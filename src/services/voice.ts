import {
  VOICE_CLIP_TEXT,
  getLetterVoiceClip,
  type VoiceClipId,
  type VoiceGender,
} from '../data/voiceManifest.ts';
import type { GuestId, Order } from '../types/game';
import type { GuidedHintState } from '../utils/guidedHints.ts';

const MALE_VOICE_GUESTS = new Set<GuestId>([
  'persyk',
  'marsel',
  'raccoon',
  'cockatoo',
  'mandrivnyk',
]);

const VOICE_CACHE_VERSION = 'v4';

/**
 * Resolves a dedicated studio ElevenLabs MP3 clip for Mood Riddles, Cross-Guest Friendship Gifts,
 * and Story Chapters so ZERO guests ever fall back to robotic browser SpeechSynthesis!
 */
export function resolveStoryVoiceClip(order: Order): VoiceClipId | null {
  if (order.isMoodRiddle) {
    switch (order.guestId) {
      case 'puh':
        return 'riddle_puh';
      case 'miya':
        return 'riddle_miya';
      case 'luna':
        return 'riddle_luna';
      case 'persyk':
        return 'riddle_persyk';
      case 'marsel':
        return 'riddle_marsel';
      case 'sofiya':
        return 'riddle_sofiya';
      default:
        return null;
    }
  }

  if (order.friendGiftRole && order.friendGiftMomentId) {
    const key = `gift_${order.friendGiftMomentId}_${order.friendGiftRole}` as VoiceClipId;
    if (VOICE_CLIP_TEXT[key]) return key;
  }

  if (order.birthdayStoryRole && order.birthdayTheme) {
    const key = `bday_${order.birthdayTheme}_${order.birthdayStoryRole}` as VoiceClipId;
    if (VOICE_CLIP_TEXT[key]) return key;
  }

  if (order.mysteryRole) {
    const key = order.mysteryRole as VoiceClipId;
    if (VOICE_CLIP_TEXT[key]) return key;
  }

  if (order.starlightRole) {
    const key = order.starlightRole as VoiceClipId;
    if (VOICE_CLIP_TEXT[key]) return key;
  }

  if (order.expeditionRole) {
    if (order.expeditionRole === 'expedition_day1_pack' && order.expeditionRoute) {
      const key = `exp_${order.expeditionRoute}_day1` as VoiceClipId;
      if (VOICE_CLIP_TEXT[key]) return key;
    }
    if (order.expeditionRole === 'expedition_day2_postcard') {
      return 'exp_day2_postcard';
    }
    if (order.expeditionRole === 'expedition_day3_return') {
      return 'exp_day3_return';
    }
  }

  return null;
}

/**
 * Pure composer turning any guest Order into an ordered list of studio Ukrainian MP3 voice clips.
 * Exported so domain tests verify 100% clip coverage without DOM Audio dependencies!
 */
export function buildOrderVoiceClips(order: Order): VoiceClipId[] {
  const storyClip = resolveStoryVoiceClip(order);
  if (storyClip) {
    return [storyClip];
  }

  if (order.isTravelerGuest || order.drinkId === 'traveler_any') {
    return ['ord_traveler'];
  }

  const clips: VoiceClipId[] = [];
  if (order.guestId === 'anyutka') {
    clips.push('ord_want_anyutka');
  } else if (order.guestId === 'mariyka') {
    clips.push('ord_want_mariyka');
  } else if (order.guestId === 'sisters') {
    clips.push('ord_want_sisters');
  } else if (MALE_VOICE_GUESTS.has(order.guestId)) {
    clips.push('ord_want_male');
  } else {
    clips.push('ord_want_female');
  }

  if (order.drinkId === 'secret_daily') {
    clips.push('ord_secret');
  } else {
    clips.push(`drink_${order.drinkId}`);
  }

  if (order.isCombo && order.pastryId) {
    clips.push('ord_and', `pastry_${order.pastryId}`);
  }

  if (order.serviceMode === 'takeaway') {
    clips.push('ord_takeaway');
  }

  if (order.wantsLatteArt) {
    clips.push('ord_latte_art');
  }

  return clips;
}

/**
 * Pure composer mapping a live GuidedHintState to short modular voice clips
 * so non-reading young children hear the exact next tap!
 */
export function buildGuidedHintVoiceClips(hint: GuidedHintState): VoiceClipId[] {
  if (hint.highlightServe) return ['hint_serve'];
  if (hint.highlightPutOnTray) return ['hint_put_tray'];
  if (hint.highlightClear) return ['hint_clear'];
  if (hint.highlightBlendButton) return ['hint_blend'];
  if (hint.highlightWhippedCream) return ['hint_whipped'];
  if (hint.highlightWarmCroissant) return ['hint_warm'];
  if (hint.highlightBakePizza) return ['hint_bake'];

  if (hint.highlightTab === 'hot') return ['hint_open_hot'];
  if (hint.highlightTab === 'cold') return ['hint_open_cold'];
  if (hint.highlightTab === 'pastry') return ['hint_open_pastry'];

  if (hint.highlightHotIngredients.length > 0) {
    const first = hint.highlightHotIngredients[0];
    return ['hint_add', `ing_${first}`];
  }
  if (hint.highlightCocktailIngredients.length > 0) {
    const first = hint.highlightCocktailIngredients[0];
    return ['hint_add', `ing_${first}`];
  }
  if (hint.highlightBlenderIngredients.length > 0) {
    const first = hint.highlightBlenderIngredients[0];
    return ['hint_add', `ing_${first}`];
  }
  if (hint.highlightPastryBase) {
    return ['hint_add', `base_${hint.highlightPastryBase}`];
  }
  if (hint.highlightDonutGlaze && hint.highlightDonutGlaze !== 'none') {
    return ['hint_add', `glaze_${hint.highlightDonutGlaze}`];
  }
  if (hint.highlightDonutSprinkles) {
    return ['hint_add', 'glaze_sprinkles'];
  }
  if (hint.highlightWaffleTopping) {
    return ['hint_add', `waffle_${hint.highlightWaffleTopping}`];
  }
  if (hint.highlightPizzaToppings.length > 0) {
    return ['hint_add', `pizza_${hint.highlightPizzaToppings[0]}`];
  }
  if (hint.hallText.includes('Наступний гість')) {
    return ['hint_next'];
  }
  return [];
}

class HybridVoiceEngine {
  private muted = false;
  private activeAudio: HTMLAudioElement | null = null;
  private audioCache = new Map<VoiceClipId, HTMLAudioElement>();
  private seqToken = 0;

  setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stop();
    }
  }

  stop() {
    this.seqToken += 1;
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.currentTime = 0;
      } catch {
        // Ignore audio element reset errors
      }
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore synthesis cancel errors
      }
    }
  }

  private getAudioElement(clipId: VoiceClipId): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }
    let audio = this.audioCache.get(clipId);
    if (!audio) {
      audio = new Audio(`./audio/voice/${clipId}.mp3?v=${VOICE_CACHE_VERSION}`);
      audio.preload = 'auto';
      this.audioCache.set(clipId, audio);
    }
    return audio;
  }

  /** Plays a single studio Ukrainian MP3 clip and resolves cleanly (never switches to robotic OS TTS) */
  private playOneClip(clipId: VoiceClipId, token: number): Promise<void> {
    return new Promise((resolve) => {
      if (this.muted || token !== this.seqToken) {
        resolve();
        return;
      }

      const audio = this.getAudioElement(clipId);
      if (!audio) {
        resolve();
        return;
      }

      const cleanup = () => {
        audio.onended = null;
        audio.onerror = null;
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
      };

      audio.onended = () => {
        cleanup();
        resolve();
      };

      audio.onerror = () => {
        // Resolve quietly instead of switching mid-sentence to a mismatched OS browser TTS voice
        cleanup();
        resolve();
      };

      try {
        audio.currentTime = 0;
        audio.volume = 0.94;
        this.activeAudio = audio;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            // Autoplay blocked before first user gesture — resolve quietly with zero console noise
            cleanup();
            resolve();
          });
        }
      } catch {
        cleanup();
        resolve();
      }
    });
  }

  private speakViaWebSpeech(
    text: string,
    gender: VoiceGender,
    token: number
  ): Promise<void> {
    return new Promise((resolve) => {
      if (
        this.muted ||
        token !== this.seqToken ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        typeof SpeechSynthesisUtterance === 'undefined'
      ) {
        resolve();
        return;
      }

      const cleanText = text
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (!cleanText) {
        resolve();
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = 'uk-UA';
        utter.rate = 0.94;
        utter.pitch = gender === 'male' ? 0.92 : 1.08;
        const voices = window.speechSynthesis.getVoices();
        const ukVoices = voices.filter((v) =>
          v.lang.toLowerCase().startsWith('uk')
        );
        if (ukVoices.length > 0) {
          const preferred =
            ukVoices.find((v) =>
              gender === 'male'
                ? /ostap|male/i.test(v.name)
                : /polina|google|lesya|female/i.test(v.name)
            ) ?? ukVoices[0];
          utter.voice = preferred;
        }
        utter.onend = () => resolve();
        utter.onerror = () => resolve();
        window.speechSynthesis.speak(utter);
      } catch {
        resolve();
      }
    });
  }

  playClip(clipId: VoiceClipId) {
    if (this.muted) return;
    void this.playClips([clipId]);
  }

  async playClips(clipIds: VoiceClipId[]) {
    if (this.muted || clipIds.length === 0) return;
    this.stop();
    const token = this.seqToken;

    for (let i = 0; i < clipIds.length; i++) {
      if (this.muted || token !== this.seqToken) return;
      await this.playOneClip(clipIds[i], token);
      if (i < clipIds.length - 1 && token === this.seqToken && !this.muted) {
        await new Promise((r) => window.setTimeout(r, 75));
      }
    }
  }

  /** Hybrid free-form Ukrainian narrator (ideal for Story chapters & custom Secret Drinks!) */
  speakText(text: string, gender: VoiceGender = 'female') {
    if (this.muted || !text.trim()) return;
    this.stop();
    const token = this.seqToken;
    void this.speakViaWebSpeech(text, gender, token);
  }

  /** Plays the studio-quality character-voiced MP3 for built-in Mailbox letters, falling back to Web Speech for custom letters */
  speakLetter(letterId: string, fallbackText: string) {
    if (this.muted) return;
    const clipId = getLetterVoiceClip(letterId);
    if (clipId) {
      this.playClip(clipId);
      return;
    }
    this.speakText(fallbackText, 'female');
  }

  speakOrder(order: Order, _customSpeechText?: string) {
    if (this.muted) return;
    // Always play our unified studio ElevenLabs MP3 voice clips (including Story chapters,
    // Friendship Gift exchanges, and Mood Riddles) — never fall back to robotic OS TTS!
    void _customSpeechText;
    void this.playClips(buildOrderVoiceClips(order));
  }

  speakGuidedHint(hint: GuidedHintState) {
    if (this.muted) return;
    const clips = buildGuidedHintVoiceClips(hint);
    if (clips.length > 0) {
      void this.playClips(clips);
    }
  }

  speakValidationError(
    feedback: string,
    isPuhCoffeeReject?: boolean,
    guestId?: GuestId
  ) {
    if (this.muted) return;
    if (isPuhCoffeeReject) {
      this.playClip(
        guestId === 'mariyka' ? 'err_no_coffee_mariyka' : 'err_no_coffee_puh'
      );
      return;
    }
    if (feedback.includes('із собою')) {
      this.playClip('err_need_takeaway');
      return;
    }
    if (feedback.includes('спекти')) {
      this.playClip('err_need_bake');
      return;
    }
    if (feedback.includes('підігрій')) {
      this.playClip('err_need_warm');
      return;
    }
    this.playClip('err_try_again');
  }

  speakPraise(guestId: GuestId) {
    if (this.muted) return;
    if (guestId === 'sisters') {
      this.playClip('praise_sisters');
      return;
    }
    if (MALE_VOICE_GUESTS.has(guestId)) {
      this.playClip('praise_male_1');
      return;
    }
    this.playClip(Math.random() < 0.5 ? 'praise_female_1' : 'praise_female_2');
  }
}

export const voice = new HybridVoiceEngine();
