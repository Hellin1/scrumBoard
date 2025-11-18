import { forwardRef } from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

const InputElement = forwardRef<HTMLInputElement, Props>((props, ref) => {
    return <div className="w-full">
            <input type="text" className="block w-full px-3 py-2
            bg-white border border-gray-300 rounded-lg shadow-sm
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            text-gray-700 text-sm" ref={ref} {...props} />
    </div>;
});

InputElement.displayName = "TextInput"; // needed for forwardRef

export default InputElement;