const ONES = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
const TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const HUNDREDS = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];

const SCALES = [
  { one: 'ألف', two: 'ألفان', many: 'آلاف' },
  { one: 'مليون', two: 'مليونان', many: 'ملايين' },
  { one: 'مليار', two: 'ملياران', many: 'مليارات' },
];

function belowThousand(n: number): string {
  const parts: string[] = [];
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;

  if (hundreds) parts.push(HUNDREDS[hundreds]);
  if (rest) {
    if (rest < 20) parts.push(ONES[rest]);
    else {
      const ones = rest % 10;
      const tens = Math.floor(rest / 10);
      parts.push(ones ? `${ONES[ones]} و${TENS[tens]}` : TENS[tens]);
    }
  }
  return parts.join(' و');
}

function withScale(chunk: number, scale: (typeof SCALES)[number] | null): string {
  if (!scale) return belowThousand(chunk);
  if (chunk === 1) return scale.one;
  if (chunk === 2) return scale.two;
  if (chunk === 200) return `مائتا ${scale.one}`;
  if (chunk <= 10) return `${belowThousand(chunk)} ${scale.many}`;
  return `${belowThousand(chunk)} ${scale.one}`;
}

export function numberToArabicWords(value: number): string {
  if (!Number.isInteger(value) || value <= 0 || value > 999_999_999_999) return '';
  if (value === 1) return 'جنيه مصري واحد';
  if (value === 2) return 'جنيهان مصريان';

  const chunks: number[] = [];
  for (let n = value; n > 0; n = Math.floor(n / 1000)) chunks.push(n % 1000);

  const parts: string[] = [];
  for (let i = chunks.length - 1; i >= 0; i--) {
    if (chunks[i]) parts.push(withScale(chunks[i], i ? SCALES[i - 1] : null));
  }

  const last = value % 100;
  const currency = last >= 3 && last <= 10 ? 'جنيهات مصرية' : 'جنيه مصري';
  return `${parts.join(' و')} ${currency}`;
}