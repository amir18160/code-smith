import { JSX, useState } from "react";

import { convert, Format } from "../../services/converters/converter";
import CodeEditor from "../editor/CodeEditor";

const formats: Format[] = ["json", "yaml", "xml"];

export default function DataConverter(): JSX.Element {
    const [from, setFrom] = useState<Format>("json");

    const [to, setTo] = useState<Format>("yaml");

    const [input, setInput] = useState("");

    const [output, setOutput] = useState("");

    function handleConvert(): void {
        try {
            const result = convert(input, from, to);

            setOutput(result);
        } catch {
            setOutput("Invalid input");
        }
    }

    return (
        <div className="space-y-4 p-6">
            <h1 className="text-2xl font-bold">Data Converter</h1>

            <div className="flex gap-4">
                <select value={from} onChange={(e) => setFrom(e.target.value as Format)}>
                    {formats.map((x) => (
                        <option key={x}>{x}</option>
                    ))}
                </select>

                <span>→</span>

                <select value={to} onChange={(e) => setTo(e.target.value as Format)}>
                    {formats.map((x) => (
                        <option key={x}>{x}</option>
                    ))}
                </select>
            </div>
            <button className="rounded bg-black px-4 py-2 text-white" onClick={handleConvert}>
                Convert
            </button>
            <div className="grid grid-cols-2 gap-4">
                <CodeEditor value={input} onChange={(s) => setInput(s)} />
                <CodeEditor value={output} onChange={() => {}} />
            </div>
        </div>
    );
}
