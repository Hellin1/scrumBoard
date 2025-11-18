import { forwardRef } from "react";
import { twMerge } from 'tailwind-merge';


const defaultClassName = `block w-64 px-3 py-2
bg-white border border-gray-300 rounded-lg shadow-sm
focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
text-gray-700 text-sm`;

const SelectBox = forwardRef<
    HTMLSelectElement,
    {
        elements: { id: string | number; name: string }[];
        className?: string;
        selected?: string | number | null;
    }
>(({ elements, className, selected = null }, ref) => {
    return (
        <select
            ref={ref}
            className={twMerge(defaultClassName, className)}
            defaultValue={selected ?? ""}
        >
            {elements?.map((d) => (
                <option value={d.id} key={d.id}>
                    {d.name}
                </option>
            ))}
        </select>
    );
});

export default SelectBox;