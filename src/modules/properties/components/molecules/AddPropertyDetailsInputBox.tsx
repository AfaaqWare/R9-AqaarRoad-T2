import { cn } from '@/lib/utils';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import React from 'react';
import { UseFormRegisterReturn } from 'react-hook-form';

interface props{
    labeltxt : React.ReactNode,
    inputplaceholder : string,
    className ?: string,
    inputclassname ?:string,
    register ?:  UseFormRegisterReturn,
    readOnly ?: boolean,
    error?: string;
    type?: React.HTMLInputTypeAttribute;
    min?: number;
    max?: number;
    step?: number | "any";
}

export default function PropertyDetailsInputBox({labeltxt,inputplaceholder,className,inputclassname,register ,readOnly,error, type = "text",min,max,step} :props) {
  return (
    <div  className={cn("flex flex-col gap-4 ",className)} >
        <Label className="ds-text-bold ds-text-md">{labeltxt}</Label>
        <Input className={cn("p-4.5 border-none ds-bg",inputclassname, readOnly && "ds-bg-disabled ds-text-placeholder cursor-not-allowed focus-visible:ring-0 caret-transparent")} 
          placeholder={inputplaceholder}  
          {...register}
          readOnly={readOnly}
          type={type}
          min={min}
          max={max}
          step={step}
        > 
        </Input>
        {error && (
          <p className="text-sm ds-text-error">{error}</p>
        )}
        
    </div>
  )
}
