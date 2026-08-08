import { JSX } from "react";

import { FiCode, FiMinimize2, FiTrash2, FiCopy } from "react-icons/fi";

interface Props {
    value: string;
    setValue: (v: string) => void;
}

export default function JsonToolbar({ value, setValue }: Props): JSX.Element {
    function beautify(): void {
        try {
            const obj = JSON.parse(value);

            setValue(JSON.stringify(obj, null, 2));
        } catch {
            console.error("Failed to beautify JSON");
        }
    }

    function minify(): void {
        try {
            const obj = JSON.parse(value);

            setValue(JSON.stringify(obj));
        } catch {
            console.error("Failed to minify JSON");
        }
    }

    function clear(): void {
        setValue("");
    }

    async function copy(): Promise<void> {
        await navigator.clipboard.writeText(value);
    }

    return (
        <div className="flex gap-2 border-b border-gray-200 px-6 py-3">
            <button onClick={beautify} className="tool-btn">
                <FiCode />
                Beautify
            </button>

            <button onClick={minify} className="tool-btn">
                <FiMinimize2 />
                Minify
            </button>

            <button onClick={copy} className="tool-btn">
                <FiCopy />
                Copy
            </button>

            <button onClick={clear} className="tool-btn text-red-600">
                <FiTrash2 />
                Clear
            </button>
        </div>
    );
}
