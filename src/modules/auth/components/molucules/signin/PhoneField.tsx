import FieldLabel from '../../atoms/signin/FieldLabel';

type Props = { label: string; value: string; onChange: (value: string) => void };

export default function PhoneField({ label, value, onChange }: Props) {
  return (
    <div>
      <FieldLabel htmlFor="phone">{label}</FieldLabel>
      <div className="flex gap-4 sm:gap-8" dir="ltr">
        <div className="flex h-[58px] w-[86px] shrink-0 items-center justify-center rounded-lg bg-field text-base font-medium text-field-text sm:w-[120px]">
          +20
        </div>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d\s-]/g, ''))}
          className="focus-ring h-[58px] min-w-0 flex-1 rounded-lg bg-field px-6 text-right text-base text-field-text outline-none"
        />
      </div>
    </div>
  );
}