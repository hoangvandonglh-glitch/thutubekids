// Permanent redirects for URLs of the old WordPress site (replaced Oct 2026).
// Slugs come from the Search Console "Pages" report (last 16 months).
//
// - Same song/story exists as a video  -> that video page
// - Only the topic exists              -> matching category page
// - No related content (coloring pages, drawing guides, PDFs, tags) -> not
//   listed on purpose: they stay 404, unrelated redirects count as soft 404s.
const legacySlugsByDestination = {
  '/video/baby-shark-dance': [
    'cocomelon-baby-shark-song-and-lyrics-nursery-rhymes',
    'baby-shark-submarine-more-nursery-rhymes-kids-songs-cocomelon',
  ],
  '/video/five-little-monkeys': [
    'five-little-monkeys-jumping-on-the-bed-nursery-rhymes-and-baby-songs-dave-and-ava',
    'five-little-monkeys-jumping-on-the-bed-lyrics',
  ],
  '/video/johny-johny-yes-papa': [
    'johny-johny-yes-papa-lyrics',
    'johny-johny-yes-papa-cocomelon-delightful-kids-rhyme-adventure',
    'johny-johny-yes-papa-2d-cocomelon-lyrics',
    'johny-johny-yes-papa-nursery-rhymes-kids-songs',
    'johny-johny-yes-papa-lyrics-in-english-chuchutv-nursery-rhymes',
    'explore-johny-johny-yes-papa-lyrics-in-english-for-kids',
  ],
  '/video/wheels-on-the-bus': [
    'wheels-on-the-bus-cocomelon-lyrics',
    'wheels-on-the-bus-fun-learning-nursery-rhyme-kids-song',
    'wheels-on-the-fire-truck-cocomelon-fun-rhymes-for-little-ones',
    'wheels-on-the-camper-van-song',
    'wheels-on-the-ice-cream-truck-nursery-rhyme-for-kids',
    'wheels-on-the-taxi-fun-vehicles-nursery-rhymes-for-children',
    'wheels-on-the-lullaby-bus-the-quiet-revolution-in-kids-bedtime-content',
    'las-ruedas-del-autobus',
  ],
  '/video/wheels-on-the-santa-bus-cocomelon-nursery-rhymes-kids-songs': [
    'wheels-on-the-christmas-bus-song-cocomelon-festive-fun-for-kids',
  ],
  '/video/twinkle-twinkle-little-star': [
    'twinkle-twinkle-little-star-cocomelon-nursery-rhymes-kids-songs',
    'twinkle-twinkle-little-star-cocomelon-magical-kids-tune',
  ],
  '/video/baa-baa-black-sheep': [
    'cocomelon-baa-baa-black-sheep',
    'baa-baa-black-sheep-animal-songs-for-kids',
    'yeehaw-unwrapping-the-charm-of-cocomelon-baa-baa-black-sheep-cowboy-cody',
  ],
  '/video/bingo-dog-song': [
    'cocomelon-bingo-song-and-lyrics-nursery-rhymes-kids-songs',
    'little-bo-peep-bingo-song-and-more-nursery-rhymes-baby-songs',
    'buscando-a-bingo-cocomelon-tv',
  ],
  '/video/if-youre-happy-and-you-know-it': [
    'if-youre-happy-and-you-know-it-lyrics',
    'happy-and-you-know-it-dance',
    'if-youre-happy-and-you-know-it-part-2-fun-with-little-baby-bum',
    'if-youre-happy-and-you-know-it-part-2-learn-with-little-baby-bum-nursery-rhymes-for-babies',
    'si-estas-feliz-lo-sabes-cocomelon-tv',
  ],
  '/video/hello-song-for-kids': [
    'hello-hello-how-are-you',
  ],
  '/video/the-abc-alphabet-song': [
    'the-alphabet-song-lyrics',
    'cocomelon-the-abc-song-and-lyrics',
    'cocomelon-abc-song-abc-song-for-baby',
    'discover-the-fun-cocomelon-abc-song-and-more-nursery-rhymes-for-kids',
  ],
  '/video/abc-phonics-song-the-singing-walrus-language-development': [
    'cocomelon-abc-phonics-song-and-lyrics',
    'abc-vehicles-phonics-song-4-chuchutv',
  ],
  '/video/brush-your-teeth-song': [
    'brush-your-teeth-song-for-kids',
    'brush-brush-brush-brush-your-teeth-with-ben-luna',
  ],
  '/video/rain-rain-go-away-beach-song-halloween-rain-more-22-min-for-kids-chuchu-tv': [
    'rain-rain-go-away-many-more-song',
    'rain-rain-go-away-song-lyrics',
    'cocomelon-rain-rain-go-away-song-and-lyrics',
    'why-cocomelons-rain-rain-go-away-dominates-kids-rain-songs-in-2024-2026',
  ],
  '/songs/rock-a-bye-baby': [
    'rock-a-bye-baby-lyrics',
    'video/rock-a-bye-baby-baby-elephant-lullabies-cocomelon-nursery-rhymes-kids-songs',
  ],
  '/video/home-sweet-home-big-brother-codys-house-tour-cocomelon-nursery-rhymes-kids-songs': [
    'home-sweet-home-song-cocomelon',
  ],
  '/video/humpty-dumpty-mix-cocomelon-nursery-rhymes-kids-songs': [
    'humpty-dumpty-grocery-store-song',
  ],
  '/video/best-of-the-best-boo-boo-song-more-and-more-30-min-of-hoi-poi-dance-time-pinkfong-official': [
    'the-boo-boo-song-cocomelon',
    'boo-boo-song-plus-more-baby-songs',
    'cocomelon-boo-boo-sick-song-comfort-your-child-during-illness',
  ],
  '/video/deck-the-halls-with-chuchu-chacha-mom-dad-christmas-songs-for-kids-in-4k-chuchu-tv': [
    'deck-the-halls-song-cocomelon',
    'fun-christmas-tree-jetpack-rescue-cocomelon-deck-the-halls-song',
  ],
  '/video/top-20-kids-christmas-songs-happy-holidays-from-super-simple-songs': [
    'the-holidays-are-here-song',
    'christmas-colors-song-cocomelon',
    'experience-the-christmas-everyday-song-cocomelon-with-jjs-festive-fun',
  ],
  '/video/top-20-halloween-songs-kids-songs-super-simple-songs': [
    'if-youre-a-monster-and-you-know-it-halloween-songs',
    'the-skeleton-dance-halloween-song-cocomelon-nursery-rhymes',
    'five-little-pumpkins-sitting-on-a-gate',
  ],
  '/video/five-little-ducks': [
    '5-little-ducks-bath-song-cocomelon-nursery-rhymes',
  ],
  '/video/finger-family-more-classic-cocomelon-nursery-rhymes-kids-songs': [
    'finger-family-nursery-rhymes-bob-the-train',
    'daddy-finger-family-song-fun-dress-up-rhyme-for-kids',
    'the-fun-new-finger-family-song-with-zoobees',
  ],
  '/video/the-three-little-pigs-story': [
    'three-little-pigs-2-cocomelon-nursery-rhymes-kids-songs',
    'discover-the-delightful-three-little-pigs-nursery-rhymes-with-cocomelon',
  ],
  '/video/ol-macdonald-jj-and-bingo-meet-the-farm-animals-cocomelon-nursery-rhymes-kids-songs': [
    'old-macdonald-baby-animals-edition',
    'old-macdonald-had-a-farm-cocomelon-lyrics-animals-educational-benefits-sanrio-version-explained-2026-update',
    'old-macdonald-had-a-farm-kids-songs-baby-rhymes',
    'old-macdonald-and-the-world-of-animal-nursery-rhymes',
    'sing-along-to-old-macdonald-had-a-farm',
  ],
  '/video/scrubbity-rubbity-doo-wash-your-hands-face-fun-kids-hygiene-song-super-simple-songs': [
    'wash-your-hands-song-new-2023',
  ],
  '/video/colors-song-i-see-something-blue': [
    'the-colors-song-red-chuchu-tv',
    'the-colors-song-blue-chuchu-tv',
  ],
  '/video/train-song-grandma-and-grandpa-save-the-day-cocomelon-nursery-rhymes-kids-songs': [
    'the-enduring-charm-of-cocomelons-choo-choo-train-lyrics',
  ],
  '/video/yes-yes-im-thankful-for-vegetables-picnic-thank-you-cocomelon-nursery-rhymes-kids-songs': [
    'cocomelon-yes-yes-vegetables-song',
    'yes-yes-vegetables-with-farm-animals',
  ],
  '/category/nursery-rhymes': [
    'nursery-rhymes',
    'discover-the-hilarious-diarrhea-song-lyrics-and-fun-for-kids',
    'diarrhea-song-lyrics-parenthood',
    'peanut-butter-jelly-song',
    'hop-little-bunnies-hop-song',
    'if-i-were-a-duck-super-simple-songs',
    'chubby-cheeks-love-all-help-all',
    'meet-the-bugs-a-fun-song-for-little-learners-abc-kid-tv',
    'banana-phone-song-a-fun-and-educational-kids',
    'the-bird-song-adventure-abc-kid-tv',
    'fall-autumn-songs-kids',
    'top-10-most-food-song-for-kids',
    'yes-yes-save-the-earth-the-recycling-truck-lyrics-meaning-and-fun-recycling-activities-for-kids',
    'leapfrog-kids-froggy-friendship-song',
    'doctor-doctor-song-feel-better-soon',
    'five-strict-mommies-song-more-kids-rhymes',
    'yes-yes-stay-healthy-song-fun-ways-kids-stay-fit',
    'traffic-lights-song-safety-song-for-babies-a-fun-way-to-teach-road-safety',
  ],
  '/category/music': [
    'kick-bounce-and-play-sports-ball-song-abc-kid-tv',
    'lets-get-moving-fun-sports-song-for-kids',
  ],
  '/category/animals': [
    'learn-about-sea-animals-for-kids',
  ],
  '/category/stories': [
    'bedtime-stories',
    'bedtime-stories-for-kids',
    'funny-stories-about-friendship-and-school',
  ],
  '/contact': [
    'contact-us',
  ],
  '/privacy': [
    'privacy-policy',
  ],
  '/songs/wash-your-bum-bum': [
    'wash-your-bum-bum-tiktok',
    'wash-your-bum-bum-song',
  ],
  '/songs/cocomelon': [
    'cocomelon-nursery-rhymes',
    'top-50-video-cocomelon-popular-cocomelon-nursery-rhymes-on-youtube',
    'top-15-best-cocomelon-songs-lyrics',
    'nursery-rhymes/cocomelon',
    'the-most-popular-video-cocomelon-song',
    'nursery-rhymes/cocomelon/page/2',
    'nursery-rhymes/cocomelon-en-espanol',
  ],
  '/songs/going-to-the-forest': [
    'going-to-the-forest-song',
    'in-the-forest-we-go-nursery-rhymes-for-kids',
  ],
  '/songs/lola-the-cow': [
    'lola-the-cow-and-more-baby-song',
  ],
  '/stories/the-tortoise-and-the-hare': [
    'the-tortoise-and-the-hare-lyrics',
  ],
  '/songs/first-day-of-school': [
    'first-day-of-school-song-chuchutv',
  ],
  '/songs/dave-and-ava': [
    'dave-and-ava-nursery-rhymes-lyrics',
  ],
  '/songs/musical-instruments-song': [
    'musical-instruments-song-cocomelon-lyrics',
  ],
  '/songs/blue-whale-song': [
    'blue-whale-nursery-rhyme-song',
  ],
  '/songs/the-lunch-song': [
    'cocomelon-the-lunch-song-and-lyrics-nursery-rhymes-kids-songs',
  ],
  '/stories/the-country-mouse-and-the-city-mouse': [
    'the-country-mouse-and-the-city-mouse',
  ],
  '/songs/my-daddy-song-my-mommy-song': [
    'discover-my-daddy-song-by-cocomelon-fun-nursery-rhyme-for-fathers-day',
    'my-daddy-is-the-best-song-cocomelon-tv',
    'the-joy-of-my-mommy-song-by-cocomelon',
    'my-mommy-is-the-best-song-lyrics-cocomelon-nursery-rhymes',
  ],
  '/songs/sharing-song': [
    'cocomelon-sharing-song-and-lyrics',
  ],
  '/songs/little-moon-song': [
    'little-moon-song-cocomelon',
  ],
  '/songs/belly-button-song': [
    'belly-button-dance-cocomelon',
  ],
  '/songs/soccer-song': [
    'soccer-song-football-song-cocomelon',
    'ultimate-cheat-sheet-cocomelon-soccer-song-for-kids-lyrics-activities-learning-benefits',
  ],
  '/songs/seasons-song': [
    'the-seasons-song',
  ],
  '/songs/beach-song': [
    'beach-song-cocomelon-lyrics',
    'play-outside-at-the-beach-song',
    'cocomelon-mermaid-at-the-beach-song-and-lyrics',
  ],
  '/songs/here-comes-the-fire-truck': [
    'here-comes-the-fire-truck-song-and-lyrics-super-simple-songs',
  ],
  '/songs/jack-and-jill': [
    'discover-jack-and-jill-fun-nursery-rhyme-with-dave-and-ava',
    'jack-and-jill-youtube-nursery-rhymes-and-baby-songs-from-dave-and-ava',
  ],
  '/songs/sick-song': [
    'sick-song-cocomelon',
  ],
  '/songs/going-on-a-rocket-ship': [
    'were-going-on-a-rocket-ship',
  ],
  '/songs/jobs-song': [
    'jobs-song-professions-song',
  ],
  '/songs/english-nursery-rhymes': [
    '15-popular-english-nursery-rhymes-with-lyrics',
    'explore-15-popular-english-nursery-rhymes-with-lyrics-for-children',
  ],
  '/songs/peek-a-boo-song': [
    'cocomelon-peek-a-boo-song-and-lyrics',
    'peek-a-boo-boo-song-lyric',
  ],
  '/songs/ring-a-ring-o-roses': [
    'ring-a-ring-o-roses-lyrics',
  ],
  '/songs/london-bridge-is-falling-down': [
    'london-bridge-is-falling-down-beach-cocomelon',
  ],
  '/songs/this-old-man': [
    'this-old-man-lyrics-classic-nursery-rhyme-adventure-for-kids',
    'this-old-man-lyrics',
  ],
  '/songs/hickory-dickory-dock': [
    'hickory-dickory-dock-lyrics',
  ],
  '/songs/once-i-caught-a-fish-alive': [
    '1-2-3-4-5-once-i-caught-a-fish-alive-lyrics',
    'discover-once-i-caught-a-fish-alive-timeless-nursery-rhyme-fun',
  ],
  '/songs/skip-to-my-lou': [
    'skip-to-my-lou-lyrics',
  ],
  '/songs/five-little-firemen': [
    'five-little-firemen-dave-and-ava',
  ],
  '/songs/taekwondo-song': [
    'taekwondo-song-cocomelon-tv',
  ],
  '/songs/monster-in-my-tummy': [
    'theres-a-monster-in-my-tummy',
  ],
  '/songs/camping-song': [
    'lets-go-camping-song',
  ],
  '/stories/the-goose-that-laid-the-golden-eggs': [
    'short-stories-the-goose-with-the-golden-eggs',
  ],
  '/stories/the-fox-and-the-stork': [
    'short-stories-the-cunning-fox-and-the-clever-stork',
  ],
  '/stories/the-hungry-fox-in-the-tree-trunk': [
    'short-stories-the-hungry-fox-who-got-caught-in-the-tree-trunk',
  ],
  '/stories/the-hungry-mouse': [
    'short-stories-the-hungry-mouse',
    'tag/the-hungry-mouse-story-pdf',
  ],
  '/songs/haunted-house-song': [
    'cocomelon-haunted-house-song',
  ],
  '/songs/where-has-my-little-dog-gone': [
    'where-has-my-little-dog-gone',
  ],
  '/songs/mary-had-a-little-lamb': [
    'mary-had-a-little-lamb-lyrics',
  ],
  '/songs/five-little-speckled-frogs': [
    'five-little-speckled-frogs',
  ],
  '/songs/good-morning-songs-for-kids': [
    'good-morning-song-for-kids',
    'best-good-morning-songs-for-kids-to-start-the-day-brightly',
  ],
  '/songs/im-a-little-teapot': [
    'im-a-little-teapot-lyrics',
  ],
};

// Old posts whose exact address is not listed above, matched by the song name in the slug.
const legacySongNames = {
  'ants-go-marching': 'the-ants-go-marching',
  'pasta-song': 'pasta-song',
  'speckled-frogs': 'five-little-speckled-frogs',
  'miss-polly': 'miss-polly-had-a-dolly',
  'sippy-cup': 'sippy-cup-song',
  'this-little-light': 'this-little-light-of-mine',
  'ice-cream-song': 'ice-cream-song',
  'little-teapot': 'im-a-little-teapot',
  'little-dog-gone': 'where-has-my-little-dog-gone',
  'one-potato': 'one-potato-two-potato',
  'hop-a-little': 'hop-a-little-jump-a-little',
  'doctor-check': 'doctor-checkup-song',
  'mary-had-a-little-lamb': 'mary-had-a-little-lamb',
};

// Evaluated last, so the exact matches above always win.
const legacyPatterns = [
  ...Object.entries(legacySongNames).map(([name, slug]) => ({
    source: `/:slug((?!.*coloring)[^/]*${name}[^/]*)`,
    destination: `/songs/${slug}`,
  })),
  { source: '/nursery-rhymes/:path*', destination: '/category/nursery-rhymes' },
  { source: '/short-stories-:rest', destination: '/category/stories' },
  {
    // Remaining old posts about the same song channels / nursery rhymes.
    source:
      '/:slug((?!.*coloring)[^/]*(?:cocomelon|nursery-rhyme|dave-and-ava|chuchu)[^/]*)',
    destination: '/category/nursery-rhymes',
  },
];

export const legacyRedirects = [
  ...Object.entries(legacySlugsByDestination).flatMap(([destination, slugs]) =>
    slugs.map((slug) => ({ source: `/${slug}`, destination }))
  ),
  ...legacyPatterns,
].map((redirect) => ({ ...redirect, permanent: true }));
