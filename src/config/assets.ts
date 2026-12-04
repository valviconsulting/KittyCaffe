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
    // 8 Hot drink ingredients
    espresso: './assets/items/ing-espresso.png',
    hotWater: './assets/items/ing-hotWater.png',
    warmMilk: './assets/items/ing-warmMilk.png',
    foam: './assets/items/ing-foam.png',
    cocoa: './assets/items/ing-cocoa.png',
    cinnamon: './assets/items/ing-cinnamon.png',
    marshmallow: './assets/items/ing-marshmallow.png',
    matcha: './assets/items/ing-matcha.png',
    // 9 Cold drink & blender ingredients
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
  pastries: {
    croissant: './assets/items/pastry-croissant.png',
    cookie: './assets/items/pastry-cookie.png',
    donut_pink: './assets/items/pastry-donut_pink.png',
    donut_chocolate: './assets/items/pastry-donut_chocolate.png',
    donut_caramel: './assets/items/pastry-donut_caramel.png',
    waffle_honey: './assets/items/pastry-waffle_honey.png',
    waffle_berry: './assets/items/pastry-waffle_berry.png',
    carrot_cake: './assets/items/pastry-carrot_cake.png',
    pizza: './assets/items/pastry-pizza.png',
  } as Partial<Record<string, string>>,
  drinks: {
    espresso: './assets/items/drink-espresso.png',
    cappuccino: './assets/items/drink-cappuccino.png',
    cocoa_marshmallow: './assets/items/drink-cocoa_marshmallow.png',
    matcha_latte: './assets/items/drink-matcha_latte.png',
    babyccino: './assets/items/drink-babyccino.png',
    strawberry_milkshake: './assets/items/drink-strawberry_milkshake.png',
    vanilla_milkshake: './assets/items/drink-vanilla_milkshake.png',
    kids_mojito: './assets/items/drink-kids_mojito.png',
    sunrise: './assets/items/drink-sunrise.png',
  } as Partial<Record<string, string>>,
  wardrobe: {
    chef_hat: './assets/items/wardrobe-chef_hat.png',
    heart_glasses: './assets/items/wardrobe-heart_glasses.png',
    red_bowtie: './assets/items/wardrobe-red_bowtie.png',
    knit_scarf: './assets/items/wardrobe-knit_scarf.png',
    gold_crown: './assets/items/wardrobe-gold_crown.png',
    straw_hat: './assets/items/wardrobe-straw_hat.png',
    flower_crown: './assets/items/wardrobe-flower_crown.png',
    star_glasses: './assets/items/wardrobe-star_glasses.png',
    bell_collar: './assets/items/wardrobe-bell_collar.png',
  } as Partial<Record<string, string>>,
  decor: {
    daisy_vase: './assets/items/decor-daisy_vase.png',
    twinkle_stars: './assets/items/decor-twinkle_stars.png',
    cat_clock: './assets/items/decor-cat_clock.png',
    music_box: './assets/items/decor-music_box.png',
    cozy_lamp: './assets/items/decor-cozy_lamp.png',
    hanging_fern: './assets/items/decor-hanging_fern.png',
  } as Partial<Record<string, string>>,
} as const;
