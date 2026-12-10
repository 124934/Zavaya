import { Product } from '../types';

const STOP_WORDS = new Set([
  'for',
  'with',
  'and',
  'or',
  'the',
  'in',
  'on',
  'of',
  'to',
  'a',
  'an',
  'at',
  'by',
  'from',
  'please',
  'show',
  'me',
  'find',
  'best',
  'top',
  'nice',
  'good',
  'cute',
  'pretty',
  'pyari',
  'pyara',
  'achay',
  'acha',
  'acchi',
  'wali',
  'wala',
  'wale',
  'ke',
  'ki',
  'ka',
  'ko',
  'se',
  'mein',
  'hai',
  'rs',
  'pkr',
  'price',
  'under',
  'below',
  'less',
  'than',
  'max',
  'within',
  'around',
  'jewellery',
  'jewelry',
  'artificial',
  'fashion',
  'zavayaa',
  'item',
  'items',
  'thing',
  'things',
  'piece',
  'pieces',
  'style',
  'look',
]);

const SYNONYM_MAP: Record<string, string[]> = {
  girl: ['women', 'girls'],
  girls: ['women', 'girls'],
  woman: ['women'],
  female: ['women'],
  ladies: ['women'],
  lady: ['women'],
  larki: ['women', 'girls'],
  larkiyon: ['women', 'girls'],
  her: ['women', 'gift for her'],
  wife: ['women', 'gift for her', 'anniversary'],
  girlfriend: ['women', 'gift for her', 'heart', 'valentine'],
  gf: ['women', 'gift for her'],
  sister: ['women', 'gift for her'],
  mom: ['women', 'pearl', 'classic'],
  mother: ['women', 'pearl', 'classic'],
  dulhan: ['women', 'bridal', 'wedding', 'pearl'],
  bride: ['women', 'bridal', 'wedding', 'pearl'],
  bridal: ['women', 'wedding', 'pearl', 'crystal', 'festive'],

  boy: ['men', 'boys'],
  boys: ['men', 'boys'],
  man: ['men'],
  male: ['men'],
  gents: ['men'],
  gent: ['men'],
  guy: ['men', 'boys'],
  guys: ['men', 'boys'],
  larka: ['men', 'boys'],
  larkon: ['men', 'boys'],
  him: ['men', 'gift for him'],
  husband: ['men', 'gift for him'],
  boyfriend: ['men', 'gift for him'],
  bf: ['men', 'gift for him'],
  brother: ['men', 'gift for him'],

  sunglass: ['glasses', 'sunglasses', 'eyewear'],
  sunglasses: ['glasses', 'sunglasses', 'eyewear'],
  sunglases: ['glasses', 'sunglasses'],
  shades: ['glasses', 'sunglasses'],
  goggles: ['glasses', 'sunglasses'],
  specs: ['glasses', 'eyewear'],
  chashma: ['glasses', 'sunglasses'],
  eyewear: ['glasses', 'sunglasses'],
  frame: ['glasses', 'frames'],
  frames: ['glasses', 'frames'],

  earring: ['earrings', 'studs', 'drops', 'hoops'],
  earings: ['earrings', 'studs', 'drops', 'hoops'],
  earing: ['earrings', 'studs', 'drops', 'hoops'],
  stud: ['earrings', 'studs'],
  jhumka: ['earrings', 'drops'],
  jhumki: ['earrings', 'drops'],
  tops: ['earrings', 'studs'],
  bali: ['earrings', 'hoops'],
  ear: ['earrings'],

  necklace: ['necklaces', 'chains', 'pendants'],
  neclace: ['necklaces', 'chains', 'pendants'],
  neklace: ['necklaces', 'chains', 'pendants'],
  pendant: ['necklaces', 'pendants', 'chains'],
  pendents: ['necklaces', 'pendants', 'chains'],
  locket: ['necklaces', 'pendants'],
  choker: ['necklaces', 'choker style'],
  haar: ['necklaces', 'bridal', 'pearl'],
  mala: ['necklaces', 'beaded'],
  neck: ['necklaces', 'chains'],

  chain: ['chains', 'necklaces'],
  chains: ['chains', 'necklaces'],
  gala: ['chains', 'necklaces'],
  korean: ['korean style', 'korean fashion', 'minimalist'],
  kpop: ['korean style', 'korean fashion', 'star', 'crescent'],

  ring: ['rings', 'band', 'signet', 'solitaire'],
  rings: ['rings', 'band', 'signet', 'solitaire'],
  angoothi: ['rings', 'aqeeq', 'gemstone'],
  challa: ['rings', 'band'],
  engagement: ['solitaire', 'rings', 'promise ring'],
  promise: ['solitaire', 'rings', 'heart'],

  bracelet: ['bracelets', 'bangles', 'cuffs'],
  bracelets: ['bracelets', 'bangles', 'cuffs'],
  braclet: ['bracelets', 'bangles'],
  braslet: ['bracelets', 'bangles'],
  bangle: ['bracelets', 'bangle', 'bangles'],
  bangles: ['bracelets', 'bangles'],
  kangan: ['bracelets', 'bangles'],
  kada: ['bracelets', 'cuff', 'steel'],
  wrist: ['bracelets', 'wristwear'],

  moti: ['pearl'],
  pearls: ['pearl'],
  dil: ['heart'],
  phool: ['flower', 'floral', 'blossom', 'petal'],
  flowers: ['flower', 'floral', 'petal', 'blossom'],
  titli: ['butterfly'],
  kaala: ['black', 'noir', 'obsidian'],
  dark: ['black', 'noir', 'obsidian'],
  chandi: ['silver', 'steel', 'chrome'],
  steel: ['silver', 'stainless steel', 'steel'],
  sparkly: ['crystal', 'zircon', 'sparkle', 'pave', 'moissanite'],
  stone: ['crystal', 'zircon', 'gemstone', 'aqeeq'],
  stones: ['crystal', 'zircon', 'gemstone'],
  simple: ['minimalist', 'sleek', 'daily wear'],
  lightweight: ['daily wear', 'lightweight', 'minimalist'],
  daily: ['daily wear', 'everyday', 'casual'],
  everyday: ['daily wear', 'everyday', 'casual'],
  office: ['office wear', 'minimalist', 'sleek'],
  shaadi: ['wedding', 'bridal', 'festive', 'party wear'],
  wedding: ['wedding', 'bridal', 'festive', 'party wear'],
  party: ['party wear', 'festive', 'crystal'],
  eid: ['eid', 'eid collection', 'festive'],
  gift: ['gift', 'gift for her', 'gift for him', 'heart', 'anniversary', 'birthday'],
  present: ['gift', 'gift for her', 'gift for him'],
  birthday: ['gift', 'heart', 'butterfly', 'pearl'],
  anniversary: ['gift', 'heart', 'solitaire', 'pearl'],
  valentine: ['heart', 'gift', 'valentine', 'love'],
  cheap: ['affordable', 'budget friendly'],
  sasta: ['affordable', 'budget friendly'],
  budget: ['affordable', 'budget friendly'],
  affordable: ['affordable', 'budget friendly'],
  luxury: ['premium', 'luxury inspired', 'moissanite'],
  premium: ['premium', 'luxury inspired'],
};

function editDistanceOne(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a === b) return true;
  let diffs = 0;
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      diffs++;
      if (diffs > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < a.length || j < b.length) diffs++;
  return diffs <= 1;
}

export interface SearchResult {
  product: Product;
  score: number;
}

export function searchProducts(products: Product[], rawQuery: string): SearchResult[] {
  const clean = rawQuery.trim().toLowerCase();
  if (!clean) {
    return products.map((product) => ({ product, score: 1 }));
  }

  // Extract inline budget limit such as "under 2000", "below 1500", "max 2500"
  let inlineMaxPrice: number | null = null;
  const priceMatch = clean.match(/(?:under|below|less\s+than|max|within)\s*(?:rs\.?|pkr)?\s*(\d{3,5})/i);
  if (priceMatch) {
    inlineMaxPrice = Number(priceMatch[1]);
  }

  // Tokenize raw query
  const rawTokens = clean
    .replace(/[^a-z0-9-\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t) && !/^\d+$/.test(t));

  // If query contained only generic jewellery/budget words (e.g. "artificial jewellery" or "under 2000")
  if (rawTokens.length === 0) {
    return products
      .filter((p) => (inlineMaxPrice ? p.price <= inlineMaxPrice : true))
      .map((p) => ({
        product: p,
        score: (p.isBestSeller ? 10 : 0) + (p.isNewArrival ? 5 : 0) + (inlineMaxPrice && p.price <= inlineMaxPrice ? 20 : 1),
      }))
      .sort((a, b) => b.score - a.score);
  }

  // Detect explicit gender and subcategory intent in query
  let preferredGender: 'women' | 'men' | null = null;
  const preferredSubs = new Set<string>();
  for (const tok of rawTokens) {
    if (['women', 'woman', 'girl', 'girls', 'ladies', 'lady', 'female', 'her', 'wife', 'gf', 'girlfriend', 'sister', 'dulhan', 'bride', 'bridal', 'larki'].includes(tok)) {
      preferredGender = 'women';
    } else if (['men', 'man', 'boy', 'boys', 'gents', 'gent', 'male', 'guy', 'guys', 'him', 'husband', 'bf', 'boyfriend', 'brother', 'larka'].includes(tok)) {
      preferredGender = preferredGender === 'women' ? null : 'men';
    }

    const mapped = [tok, ...(SYNONYM_MAP[tok] || [])];
    for (const sub of ['earrings', 'necklaces', 'chains', 'rings', 'bracelets', 'glasses']) {
      if (mapped.includes(sub)) preferredSubs.add(sub);
    }
  }

  const scored: SearchResult[] = [];

  for (const p of products) {
    let score = 0;
    let matchedRawTokens = 0;

    const nameLower = p.name.toLowerCase();
    const descLower = p.description.toLowerCase();
    const subLower = p.subcategory.toLowerCase();
    const genderLower = p.gender.toLowerCase();
    const kwList = p.searchKeywords.map((k) => k.toLowerCase());
    const searchableWords = `${nameLower} ${subLower} ${genderLower} ${descLower} ${kwList.join(' ')}`
      .replace(/[^a-z0-9-\s]/g, ' ')
      .split(/\s+/);

    // Exact phrase match bonus
    if (nameLower.includes(clean)) score += 140;
    else if (descLower.includes(clean)) score += 75;
    else if (kwList.some((k) => k === clean)) score += 90;

    // Evaluate each meaningful user query token (plus expanded synonyms)
    for (const tok of rawTokens) {
      const variants = [tok, ...(SYNONYM_MAP[tok] || [])];
      let tokenHitScore = 0;

      for (let vIdx = 0; vIdx < variants.length; vIdx++) {
        const v = variants[vIdx];
        const isPrimary = vIdx === 0;
        const mult = isPrimary ? 1 : 0.85;

        if (subLower === v) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(62 * mult));
        } else if (nameLower.includes(v)) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(38 * mult));
        } else if (subLower.includes(v)) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(34 * mult));
        } else if (genderLower === v) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(24 * mult));
        } else if (kwList.some((k) => k === v || k.includes(v))) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(22 * mult));
        } else if (descLower.includes(v)) {
          tokenHitScore = Math.max(tokenHitScore, Math.round(14 * mult));
        } else if (v.length >= 5) {
          // Typo-tolerant fallback against catalog words
          if (searchableWords.some((w) => w.length >= 4 && editDistanceOne(v, w))) {
            tokenHitScore = Math.max(tokenHitScore, 11);
          }
        }
      }

      if (tokenHitScore > 0) {
        matchedRawTokens++;
        score += tokenHitScore;
      }
    }

    if (matchedRawTokens === 0) continue;

    // Bonus for covering multiple tokens from a long descriptive query
    const coverageRatio = matchedRawTokens / rawTokens.length;
    score += Math.round(coverageRatio * 45);
    if (matchedRawTokens === rawTokens.length && rawTokens.length > 1) {
      score += 35;
    }

    // Subcategory intent alignment boost
    if (preferredSubs.size > 0) {
      if (preferredSubs.has(subLower)) score += 55;
      else score -= 22;
    }

    // Gender alignment boost / penalty so e.g. "rings for boys" prioritizes men's rings
    if (preferredGender) {
      if (p.gender === preferredGender) score += 28;
      else score -= 18;
    }

    // Budget alignment boost / penalty
    if (inlineMaxPrice !== null) {
      if (p.price <= inlineMaxPrice) score += 28;
      else score -= 35;
    }

    if (score > 0) {
      scored.push({ product: p, score });
    }
  }

  return scored.sort((a, b) => b.score - a.score);
}

export const QUICK_SEARCH_SUGGESTIONS = [
  'Black Earrings',
  'Korean Chain for Men',
  'Pearl Bracelet',
  'Wedding Necklace',
  'Rimless Glasses',
  'Silver Ring',
  'Daily Wear Under 1500',
  'Gift for Her',
];
