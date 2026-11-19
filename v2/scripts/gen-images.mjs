// Generates the website photos with the GPT image API (the same models and request the Graphic Studio uses).
// The API key is read at run time from the Graphic Studio .env.local file. It is never printed or copied into this repo.
//
//   node scripts/gen-images.mjs <outDir> [name ...]     (no names = every image that is missing)
//
// Output: <outDir>/<name>.png (1536 x 1024). Existing files are skipped.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENV_FILE = process.env.STUDIO_ENV || 'D:/Work/Projects/graphics-studio/.env.local';
const MODEL = process.env.IMAGE_MODEL || 'gpt-image-2.6-sunburst';
const QUALITY = process.env.IMAGE_QUALITY || 'high';
const SIZE = '1536x1024';

const outDir = process.argv[2];
if (!outDir) { console.error('usage: node scripts/gen-images.mjs <outDir> [name ...]'); process.exit(1); }
mkdirSync(outDir, { recursive: true });

const env = Object.fromEntries(
  readFileSync(ENV_FILE, 'utf8').split(/\r?\n/).filter((l) => l && !l.startsWith('#') && l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]),
);
const KEY = env.OPENAI_API_KEY;
if (!KEY) { console.error('OPENAI_API_KEY not found in the studio env file'); process.exit(1); }

// Rules from the ABS KB (docs website-hero-image-prompts and website-section-image-prompts).
const PREFACE =
  'Photo-real documentary photograph, 3:2 landscape, 1536 x 1024. One single natural photograph, one exposure. No panels, no blurred patches, no overlays, no gradients, no empty rectangles. ' +
  'Cool, clean white daylight, neutral-to-cool white balance, white and light-grey surfaces, soft cool highlights, bright and airy. Teal is the only accent colour (teal gloves, drinkers, feeders, water lines). No beige, cream, orange or warm tones. Calm, professional mood. ';
const NEGATIVE =
  ' Do not include: text, letters, numbers, logos, labels, signs, packaging, products, bottles, syringes, watermarks, visible faces, sick or injured or dead animals, droppings, dirt, overcrowding, illustration or cartoon look, HDR, oversaturated colour. No red, yellow, green, purple or blue dominant colours.';
const ILLUS_PREFACE =
  'Clean, modern scientific 3D medical illustration, 3:2 landscape, 1536 x 1024. Soft studio lighting on a white to very light teal background. Teal and white palette only, with soft aqua highlights. Elegant, calm and professional, like a premium educational presentation. Healthy and tidy: no blood, no gore, no disease. ';
const ILLUS_NEGATIVE =
  ' Do not include: any text, letters, numbers, labels, arrows, captions, logos, watermarks, people, faces, products or packaging, cartoon characters, photographs, red or yellow or green or purple colours.';
const BAND = ' The picture will be cropped to a wide horizontal strip, so keep everything important in the vertical middle of the frame.';

const JOBS = {
  // Lifestyle (farm life, people from behind or hands only)
  'life-farmer': 'A farmer in a light grey shalwar kameez and a white cap, seen from behind, walks with a steel feed cart along a bright open-sided poultry shed in Punjab, Pakistan, in the morning. Healthy white birds on both sides, teal feeder lines, a pale sky at the open end.' + BAND,
  'life-vet-farmer': 'A veterinarian in a white coat and a farmer in a light shalwar kameez, both seen from behind, stand together at the open end of a long poultry house and look along the aisle at the healthy white flock. Bright cool morning light, a calm and trusting mood.' + BAND,
  'life-dawn-flock': 'Healthy white broilers walking calmly on a clean concrete apron at the open end of a modern poultry house in soft cool morning light, a pale blue sky and a few thin clouds above. No people.',
  'life-hands-feed': 'A farmer holds out a handful of clean pale feed pellets in weathered bare hands over a teal feeder, healthy white birds softly blurred behind. Only the hands and forearms are visible, no face.',
  // Scientific presentation (illustrations, no text)
  'sci-gut': 'The digestive tract of a chicken shown semi-transparent in a clean 3D medical illustration, with glowing teal beneficial bacteria and soft aqua villi lining the intestine, floating on a white background.',
  'sci-liver-kidney': 'The liver and kidneys of a chicken shown as a clean, healthy, semi-transparent 3D medical illustration in soft teal and white tones, floating on a white background.',
  'sci-respiratory': 'The respiratory system of a chicken (lungs and air sacs) shown as a clean, healthy, semi-transparent 3D medical illustration in soft teal and white tones, with fine light airflow lines, on a white background.',
  'sci-bone-egg': 'A cross-section of a strong, healthy eggshell and a strong bone shown in a clean 3D medical illustration, white and soft teal tones, on a white background.',
  'sci-molecules': 'Stylised vitamin and amino acid molecules shown as elegant glossy teal and white spheres joined by thin bonds, floating softly on a white background, depth of field, premium scientific presentation look.',
  // Second set: more variety (no white-house interiors, no people needed)
  lab: 'A bright, modern veterinary laboratory bench in cool daylight: a microscope, clear glass test tubes standing in a teal rack, clean glass dishes and a teal-lidded container. No people. Neat, scientific and calm.' + BAND,
  'bottles-bench': 'A clean laboratory bench with a row of clear glass bottles of clear liquid, no labels and no caps with printing, a soft teal reflection on the white bench surface, a pale window light behind. No people.' + BAND,
  'dawn-farm': 'A wide landscape at early morning: a long white modern poultry house with teal-framed fan walls beside a field of fresh young wheat, pale blue sky with a soft thin mist, a clean gravel road. No people, no vehicles.' + BAND,
  'feed-macro': 'Macro photograph of clean pale feed pellets heaped in a teal scoop on a white table, a few pellets scattered, shallow depth of field, a window blurred behind. No people.',
  'roof-sprinkler': 'A bright summer day: a sprinkler mist cooling the light-grey roof of a long white poultry house, a clear pale blue sky, fine droplets sparkling in the air, teal fan frames on the end wall. No people.',
  feathers: 'Macro photograph of pure white feathers with tiny clear water droplets resting on them, cool white light, a soft teal blur in the background corner. Abstract and clean.' + BAND,
  'news-field': 'A calm cool morning landscape: a young green wheat field with a long white poultry house in the soft distance under a pale sky, light haze, a few thin clouds. No people.' + BAND,
  hatchery: 'The inside of a modern hatchery: neat rows of white incubator cabinets with teal handles, a clean white floor, cool white light. No people, no screens with text.' + BAND,
  'steel-lines': 'Abstract architectural photograph of parallel stainless-steel and teal pipes and drinker lines receding in perspective, cool white light, white wall behind, very clean and geometric. No animals, no people.' + BAND,
  silos: 'A modern feed mill with clean steel silos and a white building under a pale cool sky, a clean concrete yard. No people, no vehicles, no markings.' + BAND,
  // Page banners (wide crop)
  solutions: 'A clean, modern broiler poultry house in Punjab, Pakistan. In the middle of the frame a veterinarian in a clean white coat, seen from the side and behind with the face not visible, crouches and gently checks a healthy white broiler with teal-gloved hands. Healthy white broilers around, a teal feeder line receding along the aisle.' + BAND,
  products: 'A low, bird-height view along a long teal nipple drinker line inside a clean, modern poultry house. Healthy white broilers drink calmly from the drinkers. The aisle recedes into bright cool daylight at the far end.' + BAND,
  distributors: 'Two people shake hands firmly in the foreground. Only the hands and forearms in clean white coat sleeves are visible, no faces. Behind them, softly blurred, long white modern poultry houses with teal-framed fan walls and a clean gravel path under a pale sky.' + BAND,
  contact: 'The welcoming entrance of a clean, modern poultry farm in Punjab, Pakistan: a plain white sliding gate standing open, a clean gravel lane leading to long white poultry houses with teal-framed fan walls, a pale clear sky. Nobody in the scene.' + BAND,
  careers: 'Three workers in white coveralls, white caps and teal gloves walk side by side down the bright aisle of a modern poultry house, seen from behind so no faces are visible. Healthy white broilers on clean litter, teal feeder lines on both sides.' + BAND,
  network: 'Aerial drone photograph taken at a 45 degree angle over rural Punjab, Pakistan: several modern long white poultry farms connected by clean straight roads, a patchwork of fields kept soft and pale, thin soft haze, a clear cool morning. No vehicles with markings.' + BAND,
  'flock-closeup': 'Macro photograph of a group of healthy white broiler chickens close together in a clean poultry house, bright clear eyes, clean feathers, upright and calm, shallow depth of field with the nearest bird sharp and the rest softly blurred, a soft teal water line blurred at the edge.' + BAND,
  'cta-aisle': 'A wide-angle view down the aisle of a clean, modern, tunnel-ventilated broiler poultry house in Punjab, Pakistan. Rows of healthy white broilers on clean light-grey litter, teal drinker and feeder lines running to the bright far end, large ceiling fans.' + BAND,
  // Segment cards
  livestock: 'Healthy cattle and buffalo standing calmly in a clean, bright, open-sided shed in Punjab, Pakistan. A teal water trough in the foreground, light-grey concrete floor. No people.',
  pets: 'A healthy, calm cat and a small dog in a bright, clean veterinary clinic room with white surfaces. A teal-gloved hand gently rests near them. No faces of people and no instruments.',
  aqua: 'Healthy silver fish swimming in clear water in a clean, bright fish tank or pond, soft ripples and light teal tones in the water, cool daylight.',
  // Problem cards
  'heat-stress': 'A bright summer poultry house in Punjab, Pakistan. A cooling-pad wall and large fans running, a fine cool mist in the air. Healthy white broilers rest calmly and drink from a teal nipple drinker line in the foreground.',
  'poor-growth-fcr': 'Shot at bird height. A neat, evenly sized flock of healthy white broilers feeding at a long teal feeder line in a clean house. The flock looks uniform and active.',
  'water-hygiene': 'Macro photograph of a clean stainless-steel and teal nipple drinker with one clear drop of water about to fall, very crisp. A few healthy white chicks softly blurred behind. Everything looks very clean.',
  'feed-storage': 'A clean, dry, well-ventilated feed store. Tidy stacks of plain white unprinted sacks on pallets, a hand in a teal glove holding a scoop of clean pale feed pellets. Bright and orderly, no mould, no dust.',
  'vaccination-care': 'Teal-gloved hands gently holding a healthy day-old chick in a clean, bright hatchery or brooder room. Calm, careful handling. No instruments visible. Faces not shown.',
  'brooding-stage': 'A brooding area with healthy fluffy chicks on clean white litter inside a round brooder guard, soft cool light, calm and tidy. The chicks look lively and well spaced.',
  'eggs-layers': 'Clean white eggs lined up on a white egg tray, shown close up. Healthy hens softly blurred in the background of a tidy layer house. Cool light, very clean.',
};


// ---------- Animated loops (GIF) ----------
// The API can return a GIF (9 frames) when output_format is 'gif'. The frame sheet has to fit the pixel budget,
// so use 768x512 or smaller. Run: node scripts/gen-images.mjs <outDir> --gif [name ...]
const GIF_PREFACE =
  'A short, seamless, gently looping animation made of 9 consecutive frames of one real photograph. Calm, small, natural motion only, the camera does not move. ' +
  'Cool, clean white daylight, neutral-to-cool white balance, white and light-grey surfaces, bright and airy. Teal is the only accent colour. No beige, cream, orange or warm tones. ';
const GIF_NEGATIVE =
  ' Do not include: text, letters, numbers, logos, labels, signs, packaging, products, watermarks, visible faces, sick or injured or dead animals, droppings, dirt, illustration or cartoon look, flicker, scene changes.';
const GIF_JOBS = {
  'heat-stress': 'A sprinkler mist cooling the light-grey roof of a long white poultry house, fine droplets drifting in the air, the fan blades on the teal-framed end wall turning slowly, a clear pale sky.',
  'poor-growth-fcr': 'Healthy white broilers pecking feed from a long teal feeder line inside a clean modern poultry house, their heads moving up and down in a calm rhythm.',
  'water-hygiene': 'A clean teal nipple drinker with a single clear water drop forming, falling and making a tiny ripple, healthy white chicks softly blurred behind.',
  'feed-storage': 'A teal scoop held by a teal-gloved hand dips into a bag of clean pale feed pellets and lifts, pellets falling gently back, tidy white sacks softly blurred behind. Only the hand is visible.',
  'vaccination-care': 'Teal-gloved hands gently cradling a healthy day-old chick which blinks and turns its head a little, other chicks moving softly in the blurred background. Only the hands are visible.',
  'brooding-stage': 'Fluffy healthy chicks moving calmly around two teal feeders inside a round brooder guard, soft cool light.',
  'eggs-layers': 'Clean white eggs on a white egg tray moving slowly along a conveyor, healthy hens softly moving in the blurred background of a tidy layer house.',
  poultry: 'Long white modern poultry houses with teal fan frames, the fan blades turning slowly, young wheat swaying in a light breeze, thin clouds drifting across a pale sky.',
  livestock: 'Healthy cattle and buffalo standing calmly in a clean bright open-sided shed, chewing and flicking their ears, the water in a teal trough rippling softly.',
  pets: 'A healthy calm cat blinking slowly beside a small white dog whose ears twitch, a teal-gloved hand resting gently near them, bright clean clinic room. No faces of people.',
  aqua: 'Healthy silver fish swimming slowly in clear water, soft ripples and light patterns moving across the surface, light teal tones.',
};

const GIF = process.argv[3] === '--gif';
const wanted = process.argv.slice(GIF ? 4 : 3);
const POOL = GIF ? GIF_JOBS : JOBS;
const names = (wanted.length ? wanted : Object.keys(POOL)).filter((n) => POOL[n]);
if (wanted.length && names.length !== wanted.length) console.error('unknown names ignored:', wanted.filter((n) => !POOL[n]).join(', '));

async function generate(name) {
  const file = join(outDir, `${name}.${GIF ? 'gif' : 'png'}`);
  if (existsSync(file)) { console.log(`skip ${name} (exists)`); return; }
  const t0 = Date.now();
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(GIF
      ? { model: MODEL, prompt: GIF_PREFACE + GIF_JOBS[name] + GIF_NEGATIVE, size: '768x512', quality: QUALITY, output_format: 'gif' }
      : { model: MODEL, prompt: name.startsWith('sci-') ? ILLUS_PREFACE + JOBS[name] + ILLUS_NEGATIVE : PREFACE + JOBS[name] + NEGATIVE, size: SIZE, quality: QUALITY }),
  });
  if (!res.ok) { console.error(`FAIL ${name}: ${res.status} ${(await res.text()).slice(0, 300)}`); return; }
  const json = await res.json();
  const b64 = json?.data?.[0]?.b64_json;
  if (!b64) { console.error(`FAIL ${name}: no image data`); return; }
  writeFileSync(file, Buffer.from(b64, 'base64'));
  console.log(`ok   ${name} (${Math.round((Date.now() - t0) / 1000)}s)`);
}

// 3 at a time
const queue = [...names];
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await generate(queue.shift()).catch((e) => console.error('ERR', e.message)); }));
console.log('done');
