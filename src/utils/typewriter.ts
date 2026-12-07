export interface BrandTypeSegments {
  firstPart: string;
  secondPart: string;
  isComplete: boolean;
}

const BRAND_FIRST = 'COACH ';
const BRAND_SECOND = 'AMGAD';
const BRAND_TOTAL_CHARS = BRAND_FIRST.length + BRAND_SECOND.length;

export function sliceUnicodeChars(text: string, visibleCount: number): string {
  if (visibleCount <= 0) return '';
  const chars = Array.from(text);
  return chars.slice(0, visibleCount).join('');
}

export function splitTypedBrand(visibleCount: number): BrandTypeSegments {
  const clamped = Math.max(0, Math.min(BRAND_TOTAL_CHARS, visibleCount));
  const firstCount = Math.min(clamped, BRAND_FIRST.length);
  const secondCount = Math.max(0, clamped - BRAND_FIRST.length);

  return {
    firstPart: BRAND_FIRST.slice(0, firstCount),
    secondPart: BRAND_SECOND.slice(0, secondCount),
    isComplete: clamped >= BRAND_TOTAL_CHARS,
  };
}
