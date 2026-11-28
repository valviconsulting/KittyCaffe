"""
Generates all neural Ukrainian MP3 voice clips for KittyCaffe ("Мур-Лате")
using Microsoft Edge Neural TTS (`uk-UA-PolinaNeural` & `uk-UA-OstapNeural`).

Usage:
  uv run --with edge-tts python scripts/generate-voice.py
"""

import asyncio
import re
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_TS = ROOT / "src" / "data" / "voiceManifest.ts"
OUT_DIR = ROOT / "public" / "audio" / "voice"
OUT_DIR.mkdir(parents=True, exist_ok=True)

VOICES = {
    "female": ("uk-UA-PolinaNeural", "+3Hz", "-3%"),
    "male": ("uk-UA-OstapNeural", "+0Hz", "-4%"),
}

LINE_RE = re.compile(
    r"\{\s*id:\s*'([^']+)',\s*text:\s*'([^']+)',\s*voice:\s*'(female|male)'\s*\}"
)


def parse_manifest() -> list[tuple[str, str, str]]:
    content = MANIFEST_TS.read_text(encoding="utf-8")
    items = LINE_RE.findall(content)
    if len(items) < 90:
        raise RuntimeError(f"Expected >= 90 clips in manifest, found {len(items)}")
    return items


async def generate_one(
    sem: asyncio.Semaphore, clip_id: str, text: str, gender: str
) -> tuple[str, int]:
    out_path = OUT_DIR / f"{clip_id}.mp3"
    if out_path.exists() and out_path.stat().st_size > 1000:
        return clip_id, out_path.stat().st_size

    voice_name, pitch, rate = VOICES[gender]
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text, voice_name, pitch=pitch, rate=rate)
                await comm.save(str(out_path))
                size = out_path.stat().st_size
                if size > 500:
                    return clip_id, size
            except Exception as err:
                if attempt == 2:
                    raise RuntimeError(f"Failed {clip_id}: {err}") from err
                await asyncio.sleep(1.0 + attempt)
    return clip_id, 0


async def main() -> None:
    items = parse_manifest()
    print(f"Generating {len(items)} Ukrainian neural voice clips into {OUT_DIR}...")
    sem = asyncio.Semaphore(6)
    results = await asyncio.gather(
        *(generate_one(sem, cid, txt, gender) for cid, txt, gender in items)
    )
    total_bytes = sum(sz for _, sz in results)
    print(
        f"DONE! {len(results)} MP3 clips ready. Total size: {total_bytes / (1024 * 1024):.2f} MB"
    )


if __name__ == "__main__":
    asyncio.run(main())
