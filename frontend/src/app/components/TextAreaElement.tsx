import { forwardRef } from "react";
import { twMerge } from 'tailwind-merge';

type Props = React.InputHTMLAttributes<HTMLTextAreaElement>;

const defaultClassName = `block w-full px-3 py-2
        bg-white border border-gray-300 rounded-lg shadow-sm
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        text-gray-700 text-sm`;


const TextArea = forwardRef<HTMLTextAreaElement, Props>((props, ref) => {
    return <div>
        <textarea ref={ref} {...props} className={twMerge(defaultClassName, props.className)}>
        </textarea>
    </div>;
});

TextArea.displayName = "textArea";

export default TextArea;