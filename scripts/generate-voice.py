"""
Generates all neural Ukrainian MP3 voice clips for KittyCaffe ("Мур-Лате").

Supports two providers:
  1. ElevenLabs (`eleven_v3`, language_code="uk", 3 warm character voices: Sarah / Laura / Will)
     Usage:
       $env:ELEVENLABS_API_KEY="sk_..."
       python scripts/generate-voice.py --provider elevenlabs --force
  2. Microsoft Edge Neural TTS (`uk-UA-PolinaNeural` & `uk-UA-OstapNeural`, free fallback)
     Usage:
       uv run --with edge-tts python scripts/generate-voice.py --provider edge

SECURITY: Never commit API keys to git. Always supply ELEVENLABS_API_KEY via environment variable.
"""

import argparse
import asyncio
import json
import os
import re
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_TS = ROOT / "src" / "data" / "voiceManifest.ts"
OUT_DIR = ROOT / "public" / "audio" / "voice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

ELEVENLABS_VOICES = {
    "female": "EXAVITQu4vr4xnSDxMaL",  # Sarah: warm, gentle storybook narrator
    "child": "FGY2WhTYpPnrIDTdsKH5",   # Laura: bright, joyful young voice
    "male": "bIHbv24MWmeRgasZH58o",    # Will: friendly, smiling male storyteller
}

EDGE_VOICES = {
    "female": ("uk-UA-PolinaNeural", "+3Hz", "-3%"),
    "child": ("uk-UA-PolinaNeural", "+8Hz", "-1%"),
    "male": ("uk-UA-OstapNeural", "+0Hz", "-4%"),
}

LINE_RE = re.compile(
    r"\{\s*id:\s*'([^']+)',\s*text:\s*'([^']+)',\s*voice:\s*'(female|child|male)'\s*\}"
)


def parse_manifest() -> list[tuple[str, str, str]]:
    content = MANIFEST_TS.read_text(encoding="utf-8")
    items = LINE_RE.findall(content)
    if len(items) < 120:
        raise RuntimeError(f"Expected >= 120 clips in manifest, found {len(items)}")
    return items


def generate_one_elevenlabs(
    api_key: str,
    model_id: str,
    output_format: str,
    clip_id: str,
    text: str,
    role: str,
    force: bool,
) -> tuple[str, int, int]:
    out_path = OUT_DIR / f"{clip_id}.mp3"
    if not force and out_path.exists() and out_path.stat().st_size > 1000:
        return clip_id, out_path.stat().st_size, 0

    voice_id = ELEVENLABS_VOICES[role]
    url = (
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}"
        f"?output_format={output_format}"
    )

    # eleven_v3 supports discrete stability: 0.0 Creative | 0.5 Natural | 1.0 Robust
    # Use Robust (1.0) on short item titles for crystal-clear diction and Natural (0.5) for expressive sentences/letters.
    spoken_text = text.strip()
    if len(spoken_text) <= 24 and not spoken_text.endswith(("!", "?", ".", ":")):
        spoken_text = spoken_text + "."

    stability = 1.0 if len(spoken_text) <= 26 else 0.5
    payload = {
        "text": spoken_text,
        "model_id": model_id,
        "language_code": "uk",
        "voice_settings": {"stability": stability},
    }
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    headers = {
        "xi-api-key": api_key,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg",
    }

    for attempt in range(4):
        req = urllib.request.Request(url, data=body, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=45) as resp:
                audio_bytes = resp.read()
                cost_hdr = resp.headers.get("character-cost")
                cost = int(cost_hdr) if cost_hdr and cost_hdr.isdigit() else len(spoken_text)
                if len(audio_bytes) > 500:
                    out_path.write_bytes(audio_bytes)
                    return clip_id, len(audio_bytes), cost
        except urllib.error.HTTPError as err:
            err_body = err.read().decode("utf-8", errors="replace")
            if err.code in (429, 500, 502, 503, 504) and attempt < 3:
                wait_s = 2.0 * (attempt + 1)
                print(f"  [retry {attempt + 1}] {clip_id}: HTTP {err.code}, waiting {wait_s}s...")
                time.sleep(wait_s)
                continue
            raise RuntimeError(f"ElevenLabs failed for {clip_id} (HTTP {err.code}): {err_body}") from err
        except Exception as err:
            if attempt < 3:
                time.sleep(1.5 * (attempt + 1))
                continue
            raise RuntimeError(f"ElevenLabs failed for {clip_id}: {err}") from err

    return clip_id, 0, 0


async def run_elevenlabs(
    items: list[tuple[str, str, str]],
    model_id: str,
    output_format: str,
    force: bool,
    only_ids: set[str] | None,
) -> None:
    api_key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("Missing ELEVENLABS_API_KEY environment variable.")

    target_items = [it for it in items if not only_ids or it[0] in only_ids]
    print(
        f"Generating {len(target_items)} Ukrainian clips via ElevenLabs ({model_id}, {output_format}) into {OUT_DIR}..."
    )

    # Free tier allows 2 concurrent TTS requests cleanly without 429 spikes
    sem = asyncio.Semaphore(2)
    total_bytes = 0
    total_cost = 0
    completed = 0

    async def worker(cid: str, txt: str, role: str) -> None:
        nonlocal total_bytes, total_cost, completed
        async with sem:
            _, sz, cost = await asyncio.to_thread(
                generate_one_elevenlabs,
                api_key,
                model_id,
                output_format,
                cid,
                txt,
                role,
                force,
            )
            total_bytes += sz
            total_cost += cost
            completed += 1
            if completed % 20 == 0 or completed == len(target_items):
                print(f"  Progress: {completed}/{len(target_items)} clips (credits used: {total_cost})")

    await asyncio.gather(*(worker(cid, txt, role) for cid, txt, role in target_items))
    print(
        f"DONE! {len(target_items)} ElevenLabs MP3 clips ready. "
        f"Total size: {total_bytes / (1024 * 1024):.2f} MB | Credits used: {total_cost}"
    )


async def run_edge(
    items: list[tuple[str, str, str]],
    force: bool,
    only_ids: set[str] | None,
) -> None:
    import edge_tts  # Lazy import so ElevenLabs mode works with stdlib Python only

    target_items = [it for it in items if not only_ids or it[0] in only_ids]
    print(f"Generating {len(target_items)} Ukrainian clips via Edge Neural TTS into {OUT_DIR}...")
    sem = asyncio.Semaphore(6)

    async def generate_one(clip_id: str, text: str, role: str) -> int:
        out_path = OUT_DIR / f"{clip_id}.mp3"
        if not force and out_path.exists() and out_path.stat().st_size > 1000:
            return out_path.stat().st_size
        voice_name, pitch, rate = EDGE_VOICES[role]
        async with sem:
            for attempt in range(3):
                try:
                    comm = edge_tts.Communicate(text, voice_name, pitch=pitch, rate=rate)
                    await comm.save(str(out_path))
                    size = out_path.stat().st_size
                    if size > 500:
                        return size
                except Exception as err:
                    if attempt == 2:
                        raise RuntimeError(f"Failed {clip_id}: {err}") from err
                    await asyncio.sleep(1.0 + attempt)
        return 0

    sizes = await asyncio.gather(*(generate_one(cid, txt, role) for cid, txt, role in target_items))
    print(
        f"DONE! {len(sizes)} Edge MP3 clips ready. Total size: {sum(sizes) / (1024 * 1024):.2f} MB"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Ukrainian voice MP3s for KittyCaffe.")
    parser.add_argument(
        "--provider",
        choices=["elevenlabs", "edge"],
        default="elevenlabs" if os.environ.get("ELEVENLABS_API_KEY") else "edge",
    )
    parser.add_argument("--model", default="eleven_v3", help="ElevenLabs model_id (default: eleven_v3)")
    parser.add_argument("--format", default="mp3_44100_64", help="ElevenLabs output_format")
    parser.add_argument("--force", action="store_true", help="Overwrite existing MP3 clips")
    parser.add_argument("--only", nargs="*", help="Generate only specific clip IDs")
    args = parser.parse_args()

    items = parse_manifest()
    only_ids = set(args.only) if args.only else None

    if args.provider == "elevenlabs":
        asyncio.run(run_elevenlabs(items, args.model, args.format, args.force, only_ids))
    else:
        asyncio.run(run_edge(items, args.force, only_ids))


if __name__ == "__main__":
    main()
