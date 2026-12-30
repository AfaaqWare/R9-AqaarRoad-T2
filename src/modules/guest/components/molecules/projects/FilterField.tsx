import { FilterFieldProps } from "@/modules/guest/types/projects/types";
import { FilterSelect } from "../../atoms/projects/FilterSelect";

export function FilterField({
    label,
    name,
    value,
    placeholder,
    options,
    registration,
    onValueChange,
}: FilterFieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <span className="text-md font-semibold text-blue">
                {label}
            </span>
            <FilterSelect
                name={name}
                value={value}
                placeholder={placeholder}
                options={options}
                registration={registration}
                onValueChange={onValueChange}
            />
        </div>
    );
}