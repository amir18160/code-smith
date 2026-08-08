import { useState } from "react";

import { FiCode } from "react-icons/fi";

import DiffEditor, { DiffLanguage } from "../editor/DiffEditor";
import CodeEditor from "../editor/CodeEditor";

export default function Diff(): React.JSX.Element {
    const [language, setLanguage] = useState<DiffLanguage>("json");

    const [original, setOriginal] = useState("");

    const [modified, setModified] = useState("");

    return (
        <div className="flex h-full min-h-0 flex-col gap-4 overflow-hidden">
            {/* Toolbar */}

            <div className="flex shrink-0 items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3">
                <div className="flex items-center gap-3">
                    <FiCode className="text-gray-500" />

                    <span className="text-sm font-medium text-gray-700">Compare as</span>

                    <select
                        value={language}
                        onChange={(event) => {
                            setLanguage(event.target.value as DiffLanguage);
                        }}
                        className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm outline-none focus:border-gray-500"
                    >
                        <option value="json">JSON</option>

                        <option value="yaml">YAML</option>

                        <option value="xml">XML</option>

                        <option value="text">Plain Text</option>
                    </select>
                </div>
            </div>

            {/* Input editors */}

            <div className="grid shrink-0 grid-cols-2 gap-4">
                <div className="min-w-0">
                    <div className="mb-2 text-xs font-medium tracking-wide text-gray-500 uppercase">
                        Original
                    </div>

                    <CodeEditor value={original} onChange={setOriginal} height="300px" />
                </div>

                <div className="min-w-0">
                    <div className="mb-2 text-xs font-medium tracking-wide text-gray-500 uppercase">
                        Modified
                    </div>

                    <CodeEditor value={modified} onChange={setModified} height="300px" />
                </div>
            </div>

            {/* Diff */}

            <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
                <DiffEditor original={original} modified={modified} language={language} />
            </div>
        </div>
    );
}
