import { JSX, useState } from "react";

import { FiCopy, FiCode } from "react-icons/fi";

import { compile } from "json-schema-to-typescript";

interface Props {
    value: string;
}

export default function JsonGenerators({ value }: Props): JSX.Element {
    const [output, setOutput] = useState("");

    async function generateTypescript(): Promise<void> {
        try {
            const json = JSON.parse(value);

            const schema = {
                title: "GeneratedType",

                type: "object",

                properties: Object.fromEntries(
                    Object.entries(json).map(([key, val]) => [
                        key,
                        {
                            type: Array.isArray(val) ? "array" : typeof val
                        }
                    ])
                )
            };

            const result = await compile(schema, "GeneratedType");

            setOutput(result);
        } catch {
            setOutput("Invalid JSON");
        }
    }

    function generateSchema(): void {
        try {
            const json = JSON.parse(value);

            const schema = JSON.stringify(inferSchema(json), null, 2);

            setOutput(schema);
        } catch {
            setOutput("Invalid JSON");
        }
    }

    async function copy(): Promise<void> {
        await navigator.clipboard.writeText(output);
    }

    return (
        <div className="overflow-hidden rounded-xl border bg-white">
            <div className="flex gap-2 border-b p-3">
                <button onClick={generateTypescript} className="tool-btn">
                    <FiCode />
                    TypeScript
                </button>

                <button onClick={generateSchema} className="tool-btn">
                    JSON Schema
                </button>

                <button onClick={copy} className="tool-btn">
                    <FiCopy />
                    Copy
                </button>
            </div>

            <textarea
                value={output}

                readOnly

                className="h-87.5 w-full p-4 font-mono text-sm outline-none"

                placeholder="
Generated output appears here
"
            />
        </div>
    );
}

function inferSchema(value: unknown): unknown {
    if (Array.isArray(value)) {
        return {
            type: "array",

            items: value.length ? inferSchema(value[0]) : {}
        };
    }

    if (value !== null && typeof value === "object") {
        return {
            type: "object",

            properties: Object.fromEntries(
                Object.entries(value).map(([k, v]) => [k, inferSchema(v)])
            )
        };
    }

    return {
        type: typeof value
    };
}
