/**
 * Photo registry. All photos are from Wikimedia Commons under CC0 or CC BY-SA 4.0 (credits rendered on /credits/).
 * `local: true` = actually photographed in the Ahangama/Weligama area. Others are illustrative surf photos.
 * Replace with your own photos of Kabalana as soon as you have them — just swap the file, keep the slug.
 */
import type { ImageMetadata } from 'astro';
import hero_surfer from '../assets/photos/hero-surfer.jpg';
import ahangama_reef from '../assets/photos/ahangama-reef.jpg';
import reef_wave from '../assets/photos/reef-wave.jpg';
import paddle_out from '../assets/photos/paddle-out.jpg';
import weligama_surfer from '../assets/photos/weligama-surfer.jpg';
import surf_lesson from '../assets/photos/surf-lesson.jpg';
import ahangama_beach from '../assets/photos/ahangama-beach.jpg';
import midigama_sunset from '../assets/photos/midigama-sunset.jpg';
import stilt_fishermen from '../assets/photos/stilt-fishermen.jpg';
import golden_hour from '../assets/photos/golden-hour.jpg';
import sunset_silhouette from '../assets/photos/sunset-silhouette.jpg';
import weligama_bay from '../assets/photos/weligama-bay.jpg';
import run_to_surf from '../assets/photos/run-to-surf.jpg';
import surf_friends from '../assets/photos/surf-friends.jpg';

export type Photo = { src: ImageMetadata; alt: string; author: string; license: string; licenseUrl: string; source: string; place: string; local: boolean };

export const photos = {
  'hero-surfer': { src: hero_surfer, alt: "Surfer carving across a glassy turquoise wave in warm evening light", author: "Austin Neill arstyy", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Surfer_surfing_the_wave_(Unsplash).jpg", place: "Newport Beach, USA", local: false },
  'ahangama-reef': { src: ahangama_reef, alt: "Shallow reef and rock shelf exposed at low tide on the Ahangama coast, Sri Lanka", author: "Sasith Lakshan wickramasinghe", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Ahangama_view.jpg", place: "Ahangama, Sri Lanka", local: true },
  'reef-wave': { src: reef_wave, alt: "Surfer riding a clean, peeling wave at golden hour", author: "Austin Neill arstyy", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Surfer_on_the_wave_(Unsplash).jpg", place: "Newport Beach, USA", local: false },
  'paddle-out': { src: paddle_out, alt: "Aerial view of a surfer paddling out through clear green-blue water", author: "Cameron Kirby ckirby", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Surfer_in_water_(Unsplash).jpg", place: "", local: false },
  'weligama-surfer': { src: weligama_surfer, alt: "Surfer carrying a surfboard along the sandy beach at Weligama, Sri Lanka", author: "Filipp Nekhaev nekhaev", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Weligama,_Sri_Lanka_(Unsplash).jpg", place: "Weligama, Sri Lanka", local: true },
  'surf-lesson': { src: surf_lesson, alt: "Group of beginners with soft-top boards during a beach surf lesson", author: "Goldfinchshuffle", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Surf_lesson,_Essaouira,_Morocco.jpg", place: "Essaouira, Morocco", local: false },
  'ahangama-beach': { src: ahangama_beach, alt: "Turquoise water and palm-lined shore at Ahangama beach, Sri Lanka", author: "Kaushiru90", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Ahangama_Beach.jpg", place: "Ahangama, Sri Lanka", local: true },
  'midigama-sunset': { src: midigama_sunset, alt: "Sunset over the sea at Midigama on Sri Lanka’s south coast", author: "UmarAzwer", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Midigama_by_Sunset.jpg", place: "Midigama, Sri Lanka", local: true },
  'stilt-fishermen': { src: stilt_fishermen, alt: "Traditional stilt fishermen perched on poles in the surf at Ahangama, Sri Lanka", author: "Diluckshan Puviraj", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Stilt_Fishing_in_Ahangama.jpg", place: "Ahangama, Sri Lanka", local: true },
  'golden-hour': { src: golden_hour, alt: "Surfer walking out of the ocean with a board at golden hour", author: "Blake Hunter blakeh", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Surfer_at_golden_hour_(Unsplash).jpg", place: "Carlsbad, USA", local: false },
  'sunset-silhouette': { src: sunset_silhouette, alt: "Silhouette of a surfer carrying a board on the beach at sunset", author: "Rafael Le\u00e3o raflfc", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Silhouette_surfer_at_sunset_(Unsplash).jpg", place: "Sydney, Australia", local: false },
  'weligama-bay': { src: weligama_bay, alt: "Calm water and small island in Weligama Bay, Sri Lanka", author: "PIERRE ANDRE LECLERCQ", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Weligama_beach_(3).jpg", place: "Weligama, Sri Lanka", local: true },
  'run-to-surf': { src: run_to_surf, alt: "Surfer running into the waves with a board", author: "Annie Spratt anniespratt", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Surfer_running_for_the_waves_(Unsplash).jpg", place: "Cocoa Beach, USA", local: false },
  'surf-friends': { src: surf_friends, alt: "Two surfers sitting in the shallows with their boards", author: "Tim Marshall timmarshall", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Relaxing_surfers_at_Piha_Beach_(Unsplash).jpg", place: "Piha, New Zealand", local: false },
} satisfies Record<string, Photo>;

export type PhotoSlug = keyof typeof photos;
