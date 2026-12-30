import { FilterSelectProps } from "@/modules/guest/types/projects/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";

export function FilterSelect({
    value,
    placeholder,
    options,
    name,
    registration,
    onValueChange,
}: FilterSelectProps) {
    return (
        <Select name={name} value={value || null} onValueChange={onValueChange} modal={false} >
            <SelectTrigger  className="w-full rounded-md  p-5 border-gold bg-field text-sm font-semibold data-placeholder:text-gold-dark ">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent align="end" {...registration}
            >
                {options.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value} >
                        {opt.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
