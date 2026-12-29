import { cn } from "@/lib/utils";

import { Label } from "@/shared/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

import React from "react";
import { Control, Controller,RegisterOptions, FieldValues, Path } from "react-hook-form";

interface props <T extends FieldValues>  {
  labeltxt: React.ReactNode;
  className?: string;
  selectplaceholder: string;
  options: {
    label: string;
    value: string;
  }[];
  control: Control<T>;
  name: Path<T>;
  rules?: RegisterOptions<T, Path<T>>;
  
}

export default function PropertyDetailsSelectBox<T extends FieldValues>({
    labeltxt,
    className,
    options,
    selectplaceholder,
    control,
    name,
    rules
}: props <T>) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <Label className="ds-text-bold ds-text-md">{labeltxt}</Label>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field,fieldState }) => (
            <>
                <Select value={field.value ?? ""} onValueChange={field.onChange}>
                    <SelectTrigger className="ds-bg ds-text-blue-dark [&_svg]:ds-text-blue-dark w-full cursor-pointer flex-row-reverse border-none p-4.5">
                    <SelectValue
                      placeholder={selectplaceholder}
                    >
                      {options.find((option) => option.value === field.value)?.label}
                    </SelectValue>
                    </SelectTrigger>

                    <SelectContent side="bottom" align="start" alignItemWithTrigger={false}>
                    {options.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                        {option.label}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                {fieldState.error && (
                    <p className="text-sm ds-text-error">
                    {fieldState.error.message}
                    </p>
                )}
            </>
        )}
      />
    </div>
  );
}
