import FieldLabel from '../../atoms/signin/FieldLabel';

type Props = { label: string; value: string; onChange: (value: string) => void };

export default function EmailField({ label, value, onChange }: Props) {
    return (
        <div>
            <FieldLabel htmlFor="email">{label}</FieldLabel>

            <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="focus-ring h-[58px] w-full rounded-xl bg-field px-6 text-left text-base text-blue-dark rtl:text-right outline-none"
            />
        </div>
    );
}