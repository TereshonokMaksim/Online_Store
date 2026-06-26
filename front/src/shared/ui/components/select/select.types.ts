import { InputHTMLAttributes, DetailedHTMLProps } from "react";


export interface SelectProps extends DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>{
    label: string,
    placeholder: string,
    registerData: object,
    options: string[],
    width: number,
    error?: string,
    inputType?: string,
    disabled?: boolean
}