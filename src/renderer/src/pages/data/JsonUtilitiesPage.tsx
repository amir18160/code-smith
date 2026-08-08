import CodeEditor from "@renderer/components/editor/CodeEditor";
import JsonToolbar from "@renderer/components/json/JsonToolbar";
import JsonTreeView from "@renderer/components/json/JsonTreeView";
import DataStatistics from "@renderer/components/statistics/DataStatistics";
import { JSX, useState } from "react";

const defaultJson = `{
  "name": "Electron Toolkit",
  "version": "1.0.0",
  "features": [
    "JSON Formatter",
    "Validator",
    "Converter"
  ],
  "desktop": true
}`;

export default function JsonUtilitiesPage(): JSX.Element {
    const [json, setJson] = useState(defaultJson);

    return (
        <div className="flex h-full flex-col bg-white text-gray-900">
            <div className="border-b border-gray-200 px-6 py-4">
                <h1 className="text-2xl font-bold">JSON Utilities</h1>

                <p className="text-sm text-gray-500">Complete JSON developer toolkit</p>
            </div>

            <div className="overflow-y-scroll">
                <JsonToolbar value={json} setValue={setJson} />

                <CodeEditor value={json} onChange={(v) => setJson(v)} height="70vh" />

                <div className="mt-2.5 space-y-4">
                    <DataStatistics parser={JSON.parse} value={json} language="JSON" />
                    <JsonTreeView value={json} />
                </div>
            </div>
        </div>
    );
}
