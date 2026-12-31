// SAFETY AND METHOD RULES
// Everything here is decided by code, not by the AI, so it behaves the same every time.
import { HERBS, CARRIERS } from './_library.js';

export const FORMATS = {
  'infused-oil': { label: 'Infused Body Oil', code: 'O' },
  'ritual-oil':  { label: 'Ritual Body Oil', code: 'O' },
  'bath':        { label: 'Bath Blend', code: 'B' },
  'facial':      { label: 'Facial Steam', code: 'F' },
  'steam':       { label: 'Full Body Steam', code: 'S' },
  'yoni':        { label: 'Yoni Steam', code: 'Y' },
};

export const DIRECTIONS = {
  Connect: 'North · Air', Shine: 'East · Fire', Nourish: 'South · Water',
  Release: 'West · Earth', Expand: 'Center · Ether',
};

export const CHOICES = {
  temp:    { warm: 'runs warm, flushes easily', cool: 'runs cool, slow to warm up', varies: 'temperature varies' },
  energy:  { intense: 'intense, burns bright and burns out', heavy: 'steady but heavy, slow to start', scattered: 'scattered, bursts then depletion' },
  skin:    { oily: 'oily or combination, prone to redness', puffy: 'cool and pale, tends toward puffiness', dry: 'dry, thin skin, tends toward dehydration' },
  stress:  { reactive: 'reactive, prone to frustration', withdraws: 'withdraws, holds onto things', anxious: 'anxious, overwhelmed, hard to ground' },
  tTemp:   { heat: 'heat, inflammation or redness', cold: 'cold, poor circulation', neutral: 'neutral temperature' },
  tMoist:  { damp: 'damp, congested', dry: 'dry, dehydrated', balanced: 'moisture balanced' },
  tTone:   { tense: 'tense, holding', lax: 'lax, weak tone', normal: 'normal tone' },
  infusion:{ slow: 'slow jar, about two weeks', warm: 'warm way, lowest heat for several hours', levo: 'infuser machine (LEVO)' },
  cycle:   { pre: 'pre-menstrual', menstrual: 'bleeding now', post: 'post-menstrual', mid: 'mid-cycle', irregular: 'irregular or unknown', none: 'not cycling' },
};

export const SYSTEMS = ['Lymphatic', 'Nervous system', 'Womb / reproductive', 'Digestive', 'Respiratory', 'Skin', 'Muscles and joints', 'Immune', 'Emotional / energetic', 'Hair and scalp'];

// Intake checkbox value -> safety flag
const FLAG_MAP = {
  thinner: 'thinner', hormone: 'hormone', bpmed: 'bpheart', diabetesmed: 'diabetes', thyroid: 'thyroid',
  sedative: 'sedative', othermed: 'meds', preg: 'preg', daisy: 'daisy', nut: 'nut', sesame: 'sesame',
  gluten: 'gluten', nightshade: 'nightshade', aspirin: 'aspirin', bp: 'bpheart', diabetes: 'diabetes', bleeding: 'thinner',
  surgery: 'thinner', kidney: 'kidney', liver: 'liver', seizure: 'seizure', scent: 'scent', asthma: 'asthma',
  recovery: 'recovery', trauma: 'trauma', reactive: 'reactive', pelvic: 'pelvic',
};
export const INTAKE_VALUES = Object.keys(FLAG_MAP);

const FLAG_LABEL = {
  preg: 'pregnant, trying or breastfeeding', daisy: 'daisy family allergy', thinner: 'blood thinners, bleeding or surgery',
  hormone: 'hormones or birth control', bpheart: 'blood pressure or heart', diabetes: 'diabetes', thyroid: 'thyroid',
  sedative: 'sedatives or sleep medication', meds: 'other medications', seizure: 'seizures', kidney: 'kidney condition',
  liver: 'liver or gallbladder', gluten: 'gluten', nightshade: 'nightshade allergy', aspirin: 'aspirin allergy',
  nut: 'nut allergy', sesame: 'sesame allergy',
};

export function toFlags(intake) {
  return new Set((intake || []).map(v => FLAG_MAP[v]).filter(Boolean));
}

// Formats that are not safe for this person at all. Returns a message or null.
export function blockedFormat(format, flags, cycle) {
  if (format === 'yoni' && (flags.has('preg') || cycle === 'menstrual' || flags.has('pelvic'))) {
    return 'Yoni steaming is not offered during pregnancy, trying to conceive or breastfeeding, while bleeding, or with an IUD, infection, open sores or recent birth or pelvic surgery. Choose another format.';
  }
  if (format === 'steam' && flags.has('preg')) {
    return 'A full body steam raises body heat, so it is not offered in pregnancy. A warm foot oil or a lukewarm bath is a gentler doorway.';
  }
  return null;
}

// Herbs named in the "other allergies" box are taken off the shelf.
function namedIn(text, herb) {
  const t = text.toLowerCase();
  if (!t) return false;
  if (/ragweed|daisy/.test(t) && herb.avoid.includes('daisy')) return true;
  if (/\bmint/.test(t) && /mint/i.test(herb.name)) return true;
  const words = [herb.name, herb.latin.split(' ')[0]].map(s => s.toLowerCase());
  const short = herb.name.toLowerCase().replace(/ (root|leaf|peel|bean|oil|straw)$/, '').replace(/^(sweet|dried) /, '');
  return [...words, short].some(w => w.length > 2 && new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(t));
}

export function shelf(format, flags, otherAllergies = '') {
  const code = FORMATS[format].code;
  const herbs = [];
  const leftOut = [];
  for (const herb of HERBS) {
    if (!herb.use.includes(code)) continue;
    let why = herb.avoid.filter(f => flags.has(f)).map(f => FLAG_LABEL[f]);
    if (flags.has('reactive') && herb.power !== 'gentle') why.push('reactive skin');
    if (herb.scent === 'strong' && (flags.has('scent') || flags.has('asthma'))) why.push('scent sensitivity or asthma');
    if (namedIn(otherAllergies, herb)) why.push('allergy you listed');
    if (why.length) leftOut.push({ name: herb.name, why: why.join(', ') });
    else herbs.push(herb);
  }
  return { herbs, leftOut };
}

export function carrierShelf(format, flags, reading, otherAllergies = '') {
  if (FORMATS[format].code !== 'O') return [];
  const hot = runsHot(reading), cold = runsCold(reading);
  const other = otherAllergies.toLowerCase();
  return CARRIERS.filter(c => {
    if (c.name === 'Sweet Almond Oil' && (flags.has('nut') || /almond|\bnuts?\b/.test(other))) return false;
    if (c.name === 'Sesame Oil' && (flags.has('sesame') || other.includes('sesame') || (hot && !cold))) return false;
    if (c.name === 'Coconut Oil' && (other.includes('coconut') || (cold && !hot))) return false;
    if (c.name === 'Castor Oil' && flags.has('preg')) return false;
    if (c.name === 'Sunflower Oil' && other.includes('sunflower')) return false;
    return true;
  });
}

export const runsHot = r => r.temp === 'warm' || r.tTemp === 'heat';
export const runsCold = r => r.temp === 'cool' || r.tTemp === 'cold';
const isDry = r => r.skin === 'dry' || r.tMoist === 'dry';
const isDamp = r => r.skin === 'puffy' || r.tMoist === 'damp';

// Would this herb make the person's pattern worse if it were the Balancer?
// Temperature comes first; moisture only decides when temperature says nothing
// (your lesson 5.5 example warms a cold, dry client with ginger or cinnamon).
export function balancerClash(herb, reading) {
  const hot = runsHot(reading), cold = runsCold(reading);
  if (hot && !cold) return herb.temp === 'warming' ? 'is warming, but this person runs hot' : null;
  if (cold && !hot) return herb.temp === 'cooling' ? 'is cooling, but this person runs cold' : null;
  if (isDry(reading) && !isDamp(reading) && herb.moist === 'drying') return 'is drying, but this person runs dry';
  if (isDamp(reading) && !isDry(reading) && herb.moist === 'moistening') return 'is moistening, but this person runs damp';
  return null;
}

const BANNED = /\b(cures?|curing|detox\w*|diagnos\w*)\b/i;

// The automatic check. An empty list means the formula may be shown.
export function checkFormula(f, { format, herbs, carriers, reading }) {
  const problems = [];
  const byName = new Map(herbs.map(x => [x.name, x]));
  const picks = Array.isArray(f.herbs) ? f.herbs : [];
  const count = job => picks.filter(p => p.job === job).length;

  if (!DIRECTIONS[f.direction]) problems.push('direction must be one of the five');
  if (picks.length < 3 || picks.length > 5) problems.push('use 3 to 5 herbs in total');
  if (count('Lead') !== 1) problems.push('use exactly one Lead');
  if (count('Helper') < 1 || count('Helper') > 2) problems.push('use one or two Helpers');
  if (count('Balancer') !== 1) problems.push('use exactly one Balancer');
  if (count('Spark') > 1) problems.push('use at most one Spark');
  if (new Set(picks.map(p => p.name)).size !== picks.length) problems.push('do not repeat a herb');
  for (const p of picks) if (!byName.has(p.name)) problems.push(`"${p.name}" is not on the allowed shelf`);

  const bal = picks.find(p => p.job === 'Balancer');
  if (bal && byName.has(bal.name)) {
    const clash = balancerClash(byName.get(bal.name), reading);
    const fitExists = herbs.some(x => !balancerClash(x, reading));
    if (clash && fitExists) problems.push(`the Balancer ${bal.name} ${clash}`);
  }

  if (FORMATS[format].code === 'O') {
    const list = Array.isArray(f.carriers) ? f.carriers : [];
    if (list.length < 1 || list.length > 3) problems.push('use 1 to 3 carrier oils');
    for (const c of list) {
      const info = carriers.find(x => x.name === c.name);
      if (!info) problems.push(`carrier "${c.name}" is not allowed for this person`);
      else if (!(c.percent > 0) || c.percent > info.max) problems.push(`${c.name} must be between 1 and ${info.max} percent`);
    }
    if (list.reduce((sum, c) => sum + (c.percent || 0), 0) !== 100) problems.push('carrier percentages must add to 100');
  }

  const words = JSON.stringify([f.formulaName, f.subtitle, f.reading, f.directionWhy, f.doorway, f.aroma, f.ritualNote, f.checkNote, picks.map(p => p.why), (f.carriers || []).map(c => c.why)]);
  const banned = words.match(BANNED);
  if (banned) problems.push(`do not use the word "${banned[0]}"`);
  return problems;
}

const PARTS = { Lead: 4, Helper: 2, Balancer: 1 };
const JOB_ORDER = ['Lead', 'Helper', 'Balancer', 'Spark'];
const GRAMS_PER_PART = 5;

function howToMake(format, infusion, herbs, carriers) {
  const total = herbs.reduce((sum, p) => sum + (p.parts || 0) * GRAMS_PER_PART, 0) + (herbs.some(p => p.job === 'Spark') ? 1 : 0);
  if (FORMATS[format].code === 'O') {
    const oil = total * 5;
    const steps = ['Use dried herbs only. Fresh plants hold water, and water grows mold.',
      `Weigh the herbs and the oil: 1 part herb to 5 parts oil by weight.`];
    if (infusion === 'slow') steps.push('Put herbs in a clean jar, cover with oil, and keep it in a warm, dark spot for about two weeks. Shake daily.');
    else if (infusion === 'warm') steps.push('Warm the herbs in the oil on the lowest heat for several hours. Too hot makes oil go rancid faster.');
    else steps.push('LEVO, dried herbs only. If yours are fresh, run the dry cycle first (about 115°F for about 3 hours).', 'Fill the pod loosely. Set the LEVO to 115°F on the herb/low setting and infuse 8 to 10 hours, overnight. Check your machine’s guide.');
    const levo = infusion === 'levo';
    steps.push(levo
      ? 'In the morning, press and strain through the LEVO filter basket. Bottle while warm in amber glass, label it, and store away from light.'
      : 'Strain through cheesecloth or a coffee press. Bottle in amber glass and label it.');
    const shelfLife = '6 months to 1 year, if it still smells fresh. Rancid smell, mold or cloudiness: toss the jar.';
    if (levo) {
      const tidy = n => Math.round(n * 10) / 10;
      return {
        steps: steps.filter(s => !s.startsWith('Weigh the herbs')),
        batch: [
          ...herbs.map(p => ({ item: p.name, amount: p.job === 'Spark' ? '1 teaspoon' : `${p.parts * 3} tablespoons` })),
          ...carriers.map(c => ({ item: c.name, amount: `${tidy(34 * c.percent / 100)} fl oz (${tidy(34 * c.percent / 800)} cups)` })),
        ],
        batchNote: 'Full LEVO batch: 34 fl oz (1 liter) of oil, 1 part = 3 tablespoons dried herb. Halve everything for a smaller batch.',
        shelfLife,
      };
    }
    return {
      steps,
      batch: [
        ...herbs.map(p => ({ item: p.name, amount: p.job === 'Spark' ? 'a pinch (about 1 g)' : `${p.parts * GRAMS_PER_PART} g` })),
        ...carriers.map(c => ({ item: c.name, amount: `${Math.round(oil * c.percent / 100)} g` })),
      ],
      batchNote: `A small batch: ${total} g dried herb to ${oil} g oil. Scale everything together.`,
      shelfLife,
    };
  }
  const steps = {
    bath: ['Combine the dried herbs by parts.', 'Steep 1/4 to 1/2 cup of the blend in a pot of hot water for about 20 minutes, strain, and add to the bath or pour over the body.', 'Cool until comfortable. Test on your wrist first. No hot baths in pregnancy, with very low blood pressure or with open wounds.'],
    facial: ['Combine the dried herbs by parts.', 'Put 1 to 2 tablespoons in a bowl and pour over just-boiled water.', 'Steam the face for 5 to 10 minutes at a comfortable distance, eyes closed. Stop if it stings.'],
    steam: ['Combine the dried herbs by parts.', 'Simmer 1/2 cup of the blend in a large pot, then take it off the heat.', 'Tent with a towel for 10 to 20 minutes, with fresh air nearby. Stop if dizzy.'],
    yoni: ['Combine the dried herbs by parts.', 'Put 1/2 to 1 cup in the yoni seat basin and pour over just-simmered water (not boiling).', 'Test the heat before sitting. Steam for 20 to 30 minutes and stop if anything feels too warm.'],
  }[format];
  return { steps, batch: [], batchNote: '', shelfLife: 'Store the dry blend airtight, away from light, for up to 1 year.' };
}

// Turns the AI's picks into what the student sees.
export function finishFormula(f, { format, herbs, carriers, reading, flags, infusion, leftOut, otherAllergies }) {
  const byName = new Map(herbs.map(x => [x.name, x]));
  const picks = [...f.herbs]
    .sort((a, b) => JOB_ORDER.indexOf(a.job) - JOB_ORDER.indexOf(b.job))
    .map(p => {
      const info = byName.get(p.name);
      return { job: p.job, name: info.name, latin: info.latin, why: p.why, parts: PARTS[p.job] || 0, mono: info.mono };
    });
  const oils = FORMATS[format].code === 'O'
    ? f.carriers.map(c => ({ ...c, latin: carriers.find(x => x.name === c.name).latin }))
    : [];

  const check = [];
  if (format === 'facial' || format === 'steam' || format === 'yoni') check.push('Test the steam before you begin. Ask about breathing and heat tolerance.');
  else check.push('Patch test first: inner forearm, covered, 24 to 48 hours. Redness, itching, bumps or burning means no.');
  for (const p of picks) {
    const info = byName.get(p.name);
    const hits = info.care.filter(x => flags.has(x)).map(x => FLAG_LABEL[x]);
    check.push(`${p.name}: ${info.check}${hits.length ? ` You marked ${hits.join(' and ')}: confirm with their doctor before using.` : ''}`);
  }
  for (const c of oils) check.push(`${c.name}: ${carriers.find(x => x.name === c.name).check}`);
  if (flags.has('preg')) check.push('Pregnant, trying or breastfeeding: confirm with their midwife or doctor first.');
  if (flags.has('recovery')) check.push('In recovery: avoid alcohol-based products such as Florida Water or tinctures.');
  if (flags.has('trauma')) check.push('Trauma history: ask before touch, scent or closing their eyes, and accept a no.');
  if (flags.has('gluten')) check.push('Gluten: confirm every plant material is certified or clean sourced.');
  if (otherAllergies) check.push('You listed another allergy. Named herbs were removed, but check every ingredient yourself.');
  if (f.checkNote) check.push(f.checkNote);
  if (picks.some(p => !p.mono)) check.push('Herbs marked "no monograph yet" have first-draft safety notes. Look them up before use.');

  const made = howToMake(format, infusion, picks, oils);
  const warn = FORMATS[format].code === 'O' ? 'For external use only. Patch test first.' : 'For external use only.';
  return {
    formatLabel: FORMATS[format].label,
    name: f.formulaName, subtitle: f.subtitle, reading: f.reading,
    direction: f.direction, element: DIRECTIONS[f.direction], directionWhy: f.directionWhy,
    herbs: picks, carriers: oils, doorway: f.doorway, aroma: f.aroma, ritual: f.ritualNote,
    check, leftOut, ...made,
    label: [f.formulaName, `${picks.map(p => p.name).join(', ')}${oils.length ? ` in ${oils.map(c => c.name).join(', ')}` : ''}`, 'Date made: ________', warn, 'Made by: ________'],
  };
}
