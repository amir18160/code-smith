import { JSX } from "react";
import { JsonView, allExpanded } from "react-json-view-lite";

import "react-json-view-lite/dist/index.css";

export default function JsonTreeView({ value }: { value: string }): JSX.Element | null {
    let obj: object;
    try {
        obj = JSON.parse(value);
    } catch {
        return null;
    }

    return (
        <div className=" border rounded-md p-2 max-h-75 overflow-auto text-sm">
            <h2 className="font-semibold mb-3">Tree View</h2>

            <JsonView data={obj} shouldExpandNode={allExpanded} />
        </div>
    );
}
