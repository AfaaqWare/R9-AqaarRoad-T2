const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const SCALES = ['', 'thousand', 'million', 'billion'];

function belowThousand(n: number): string {
  const parts: string[] = [];
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;

  if (hundreds) parts.push(`${ONES[hundreds]} hundred`);
  if (rest) {
    if (rest < 20) parts.push(ONES[rest]);
    else {
      const ones = rest % 10;
      const tens = TENS[Math.floor(rest / 10)];
      parts.push(ones ? `${tens}-${ONES[ones]}` : tens);
    }
  }
  return parts.join(' ');
}

export function numberToEnglishWords(value: number): string {
  if (!Number.isInteger(value) || value <= 0 || value > 999_999_999_999) return '';

  const chunks: number[] = [];
  for (let n = value; n > 0; n = Math.floor(n / 1000)) chunks.push(n % 1000);

  const parts: string[] = [];
  for (let i = chunks.length - 1; i >= 0; i--) {
    if (chunks[i]) parts.push(i ? `${belowThousand(chunks[i])} ${SCALES[i]}` : belowThousand(chunks[i]));
  }

  const words = `${parts.join(' ')} Egyptian ${value === 1 ? 'pound' : 'pounds'}`;
  return words.charAt(0).toUpperCase() + words.slice(1);
}