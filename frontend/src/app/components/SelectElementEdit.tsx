import { forwardRef } from "react";
import { twMerge } from 'tailwind-merge'

const defaultClassName = `block w-64 px-3 py-2
bg-white border border-gray-300 rounded-lg shadow-sm
focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
text-gray-700 text-sm`;

type SelectBoxProps = {
    elements: { id: string; name: string }[];
    textModifier?: (text: string) => string;
    className?: string;
    onChange?: React.ChangeEventHandler<HTMLSelectElement>;
    selected?: string | null
};

const SelectBox = forwardRef<HTMLSelectElement, SelectBoxProps>(({ elements, textModifier, className, onChange, selected = null }, ref) => {
    return (
        <select ref={ref} className={twMerge(defaultClassName, className)} defaultValue={selected ?? ""} onChange={onChange}>
            {elements?.map(d => (
                <option value={d.id} key={d.id} >
                    {!textModifier && d.name}
                    {textModifier?.(d.name)}
                </option>
            ))}
        </select>
    );
});

export default SelectBox;