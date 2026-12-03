import type { GuestId, MarzipanPose } from '../types/game';

/**
 * Set to `true` once the 4 upright semi-realistic Marzipan poses
 * (`cat-marzipan-awake/wave/happy/oops.png`) are approved and placed in `public/assets/`.
 * Keeps accessory anchor transforms and zero-404 asset paths locked in sync!
 */
export const MARZIPAN_UPRIGHT_POSES_READY = true;

/**
 * External cozy semi-realistic / storybook illustrations manifest.
 * Drop PNG/WebP files into `public/assets/` using these exact filenames —
 * components automatically display them and seamlessly fall back to
 * inline SVGs while files are not yet present.
 */
export const CAFE_ASSETS = {
  background: './assets/bg-cafe.png',
  terrace: './assets/bg-terrace.png',
  garden: './assets/bg-garden.png',
  marzipan: './assets/cat-marzipan.png',
  marzipanPoses: {
    sleeping: './assets/cat-marzipan.png',
    awake: './assets/cat-marzipan-awake.png',
    wave: './assets/cat-marzipan-wave.png',
    happy: './assets/cat-marzipan-happy.png',
    oops: './assets/cat-marzipan-oops.png',
  } satisfies Record<MarzipanPose, string>,
  guests: {
    puh: './assets/guest-pukh.png',
    persyk: './assets/guest-persyk.png',
    luna: './assets/guest-luna.png',
    marsel: './assets/guest-marsel.png',
    sofiya: './assets/guest-sofia.png',
    miya: './assets/guest-miya.png',
    raccoon: './assets/guest-raccoon.png',
    red_panda: './assets/guest-red-panda.png',
    cockatoo: './assets/guest-cockatoo.png',
    mariyka: './assets/guest-mariyka.png',
    anyutka: './assets/guest-anyutka.png',
    sisters: './assets/guest-sisters.png',
    mandrivnyk: './assets/guest-mandrivnyk.png',
    custom_friend: '',
  } satisfies Record<GuestId, string>,
  /**
   * Realistic painterly transparent item sprites (256x256 WebP + PNG) in `public/assets/items/`.
   * Components automatically use the realistic sprite when mapped here and fall back to shaded SVG otherwise.
   */
  ingredients: {
    ice: './assets/items/ing-ice.png',
    soda: './assets/items/ing-soda.png',
    orangeJuice: './assets/items/ing-orangeJuice.png',
    strawberrySyrup: './assets/items/ing-strawberrySyrup.png',
    mint: './assets/items/ing-mint.png',
    lemon: './assets/items/ing-lemon.png',
    coldMilk: './assets/items/ing-coldMilk.png',
    iceCream: './assets/items/ing-iceCream.png',
    whippedCream: './assets/items/ing-whippedCream.png',
  } as Partial<Record<string, string>>,
  wardrobe: {} as Partial<Record<string, string>>,
  decor: {} as Partial<Record<string, string>>,
} as const;
