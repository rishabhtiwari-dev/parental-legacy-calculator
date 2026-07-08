/**
 * Parental Legacy & Life Factors Calculator
 *
 * Mathematical Guarantee:
 *   Sum of ALL Mother values + Sum of ALL Father values = 100 (grand total)
 *
 * Derivation:
 *   For each factor i: Mother_i = min_i + m_i * range_i
 *                      Father_i = min_i + f_i * range_i
 *   Grand total = Sum(min_i + m_i*range_i) + Sum(min_i + f_i*range_i)
 *              = 2*SUM_MINS + (m_i + f_i)*SUM_RANGES  (if m_i+f_i is constant = ALPHA)
 *
 *   Setting ALPHA = (100 - 2*SUM_MINS) / SUM_RANGES ensures grand total = 100.
 *
 * Day rule:
 *   Odd day  → Mother gets the dominant fraction (higher value)
 *   Even day → Father gets the dominant fraction
 */

export const FACTORS = [
  { name: 'Genetic Inheritance',    min: 9.333,  max: 10.777 },
  { name: 'Constitutional Vitality', min: 8.111,  max: 9.111  },
  { name: 'Mental Patterns',         min: 6.111,  max: 7.111  },
  { name: 'Intellectual Capacity',   min: 6.333,  max: 6.999  },
  { name: 'Emotional Foundation',    min: 7.111,  max: 7.999  },
  { name: 'Spiritual Lineage',       min: 5.011,  max: 6.011  },
  { name: 'Soul Connections',        min: 5.111,  max: 6.222  },
];

const SUM_MINS   = FACTORS.reduce((s, f) => s + f.min, 0);          // 47.121
const SUM_RANGES = FACTORS.reduce((s, f) => s + (f.max - f.min), 0); // 7.109

// The combined fraction (dominant + subordinate) that guarantees grand total = 100
const ALPHA = (100 - 2 * SUM_MINS) / SUM_RANGES; // ≈ 0.8099

/** Deterministic pseudo-random value in [0, 1) from a numeric seed */
function prng(seed) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

function r3(n) {
  return Math.round(n * 1000) / 1000;
}

/**
 * @param {string} dobString - 'YYYY-MM-DD' (HTML date input value)
 * @returns {object} Calculated result object
 */
export function calculateValues(dobString) {
  const [year, month, day] = dobString.split('-').map(Number);

  const isOddDay    = day % 2 !== 0;
  const dayFraction = (day - 1) / 30; // normalised 0→1 across 1–31

  // How dominant the leading parent is (increases with day number)
  // Range: 0.10 to 0.35  (safe: never pushes fractions outside [0,1])
  const dominance = 0.10 + dayFraction * 0.25;

  const dominantFrac   = ALPHA / 2 + dominance; // ≈ 0.505 → 0.755
  const subordinateFrac = ALPHA / 2 - dominance; // ≈ 0.305 → 0.055

  // Per-factor variation using year+month as seed (makes each DOB unique)
  // bias_i cancels across m and f for the same factor: (dom+bias)+(sub-bias)=ALPHA
  // → grand total is preserved exactly.
  const yearMonthSeed = year * 12 + month;

  const factors = FACTORS.map((factor, i) => {
    const range = factor.max - factor.min;

    // bias is bounded to ±0.04 so fractions never go out of [0,1]
    const bias = (prng(yearMonthSeed + i * 97) - 0.5) * 0.08;

    const mFrac = isOddDay
      ? dominantFrac   + bias
      : subordinateFrac - bias;
    const fFrac = isOddDay
      ? subordinateFrac - bias
      : dominantFrac   + bias;

    // Clamp for floating point safety
    const mClamped = Math.max(0, Math.min(1, mFrac));
    const fClamped = Math.max(0, Math.min(1, fFrac));

    const mother = factor.min + mClamped * range;
    const father = factor.min + fClamped * range;

    return {
      name:   factor.name,
      mother: r3(mother),
      father: r3(father),
      total:  r3(mother + father),
      min:    factor.min,
      max:    factor.max,
    };
  });

  // Compute totals using precise (pre-rounded) accumulation
  const motherTotal = r3(factors.reduce((s, f) => s + f.mother, 0));
  const fatherTotal = r3(factors.reduce((s, f) => s + f.father, 0));
  const grandTotal  = r3(motherTotal + fatherTotal);

  const domStr = `${String(day).padStart(2,'0')}/${String(month).padStart(2,'0')}/${year}`;

  return {
    factors,
    motherTotal,
    fatherTotal,
    grandTotal,
    dominantParent: isOddDay ? 'Mother' : 'Father',
    isOddDay,
    day,
    month,
    year,
    dobDisplay: domStr,
  };
}

/** Validate a DOB string (YYYY-MM-DD) */
export function validateDOB(dobString) {
  if (!dobString) return 'Please select a date of birth.';

  const date = new Date(dobString);
  if (isNaN(date.getTime())) return 'Invalid date. Please select a valid date.';

  if (date > new Date()) return 'Date of birth cannot be in the future.';

  const minYear = 1900;
  if (date.getFullYear() < minYear) return `Year must be ${minYear} or later.`;

  return null; // valid
}
