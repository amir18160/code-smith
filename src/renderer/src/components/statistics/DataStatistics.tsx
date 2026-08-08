import { useMemo, type JSX, type ComponentType } from "react";

import {
    FiCheck,
    FiX,
    FiBox,
    FiList,
    FiKey,
    FiLayers,
    FiType,
    FiHash,
    FiToggleRight,
    FiCircle,
    FiFileText,
    FiHardDrive
} from "react-icons/fi";

export type DataParser = (value: string) => unknown;

export interface DataStatisticsProps {
    /**
     * Raw document text.
     */
    value: string;

    /**
     * Display name of the format.
     *
     * Examples:
     * JSON, YAML, XML, TOML
     */
    language?: string;

    /**
     * Function used to parse the document.
     *
     * JSON:
     * JSON.parse
     *
     * YAML:
     * yaml.load
     *
     * TOML:
     * toml.parse
     */
    parser: DataParser;
}

interface Statistics {
    valid: boolean;

    type: string;

    size: number;
    characters: number;
    lines: number;

    objects: number;
    arrays: number;
    keys: number;

    strings: number;
    numbers: number;
    booleans: number;
    nulls: number;

    values: number;

    emptyObjects: number;
    emptyArrays: number;

    depth: number;
}

interface Metric {
    label: string;
    value: string | number;
    icon: ComponentType<{ size?: number | string }>;
}

function getRootType(value: unknown): string {
    if (value === null) {
        return "Null";
    }

    if (Array.isArray(value)) {
        return "Array";
    }

    if (typeof value === "object") {
        return "Object";
    }

    if (typeof value === "string") {
        return "String";
    }

    if (typeof value === "number") {
        return "Number";
    }

    if (typeof value === "boolean") {
        return "Boolean";
    }

    return typeof value;
}

function analyzeData(value: unknown): Omit<Statistics, "valid" | "size" | "characters" | "lines"> {
    let objects = 0;
    let arrays = 0;
    let keys = 0;

    let strings = 0;
    let numbers = 0;
    let booleans = 0;
    let nulls = 0;

    let values = 0;

    let emptyObjects = 0;
    let emptyArrays = 0;

    let maxDepth = 0;

    function walk(item: unknown, depth: number): void {
        maxDepth = Math.max(maxDepth, depth);

        if (item === null) {
            nulls++;
            values++;
            return;
        }

        if (Array.isArray(item)) {
            arrays++;

            if (item.length === 0) {
                emptyArrays++;
            }

            item.forEach((child) => walk(child, depth + 1));

            return;
        }

        if (typeof item === "object") {
            objects++;

            const entries = Object.entries(item);

            keys += entries.length;

            if (entries.length === 0) {
                emptyObjects++;
            }

            entries.forEach(([, child]) => walk(child, depth + 1));

            return;
        }

        values++;

        switch (typeof item) {
            case "string":
                strings++;
                break;

            case "number":
                numbers++;
                break;

            case "boolean":
                booleans++;
                break;
        }
    }

    walk(value, 1);

    return {
        type: getRootType(value),

        objects,
        arrays,
        keys,

        strings,
        numbers,
        booleans,
        nulls,

        values,

        emptyObjects,
        emptyArrays,

        depth: maxDepth
    };
}

function formatBytes(bytes: number): string {
    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function formatNumber(value: number): string {
    return value.toLocaleString();
}

export default function DataStatistics({
    value,
    language = "Data",
    parser
}: DataStatisticsProps): JSX.Element {
    const statistics = useMemo<Statistics>(() => {
        const size = new Blob([value]).size;

        const characters = [...value].length;

        const lines = value.length === 0 ? 0 : value.split(/\r\n|\r|\n/).length;

        try {
            const parsed = parser(value);

            return {
                valid: true,

                size,
                characters,
                lines,

                ...analyzeData(parsed)
            };
        } catch {
            return {
                valid: false,

                type: "Invalid",

                size,
                characters,
                lines,

                objects: 0,
                arrays: 0,
                keys: 0,

                strings: 0,
                numbers: 0,
                booleans: 0,
                nulls: 0,

                values: 0,

                emptyObjects: 0,
                emptyArrays: 0,

                depth: 0
            };
        }
    }, [value, parser]);

    const metrics: Metric[] = [
        {
            label: "Objects",
            value: statistics.objects,
            icon: FiBox
        },

        {
            label: "Arrays",
            value: statistics.arrays,
            icon: FiList
        },

        {
            label: "Keys",
            value: statistics.keys,
            icon: FiKey
        },

        {
            label: "Values",
            value: statistics.values,
            icon: FiLayers
        },

        {
            label: "Strings",
            value: statistics.strings,
            icon: FiType
        },

        {
            label: "Numbers",
            value: statistics.numbers,
            icon: FiHash
        },

        {
            label: "Booleans",
            value: statistics.booleans,
            icon: FiToggleRight
        },

        {
            label: "Nulls",
            value: statistics.nulls,
            icon: FiCircle
        },

        {
            label: "Depth",
            value: statistics.depth,
            icon: FiLayers
        },

        {
            label: "Lines",
            value: formatNumber(statistics.lines),
            icon: FiFileText
        },

        {
            label: "Characters",
            value: formatNumber(statistics.characters),
            icon: FiType
        },

        {
            label: "Size",
            value: formatBytes(statistics.size),
            icon: FiHardDrive
        }
    ];

    return (
        <section className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
            {/* Header */}

            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                        <FiLayers size={14} />
                    </span>

                    <div className="flex min-w-0 items-baseline gap-2">
                        <h2 className="truncate text-sm font-semibold text-gray-800">Statistics</h2>

                        <span className="hidden text-xs text-gray-400 sm:inline">{language}</span>
                    </div>
                </div>

                <div
                    className={`flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${
                        statistics.valid ? `bg-green-50 text-green-700` : `bg-red-50 text-red-700`
                    } `}
                >
                    {statistics.valid ? <FiCheck size={12} /> : <FiX size={12} />}

                    {statistics.valid ? "Valid" : "Invalid"}
                </div>
            </div>

            {/* Primary information */}

            <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
                <div className="px-4 py-2.5">
                    <p className="text-[10px] font-medium tracking-wider text-gray-400 uppercase">
                        Type
                    </p>

                    <p className="mt-0.5 truncate text-sm font-semibold text-gray-800">
                        {statistics.type}
                    </p>
                </div>

                <div className="px-4 py-2.5">
                    <p className="text-[10px] font-medium tracking-wider text-gray-400 uppercase">
                        Size
                    </p>

                    <p className="mt-0.5 text-sm font-semibold text-gray-800">
                        {formatBytes(statistics.size)}
                    </p>
                </div>

                <div className="px-4 py-2.5">
                    <p className="text-[10px] font-medium tracking-wider text-gray-400 uppercase">
                        Depth
                    </p>

                    <p className="mt-0.5 text-sm font-semibold text-gray-800">{statistics.depth}</p>
                </div>
            </div>

            {/* Metrics */}

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                {metrics.map(({ label, value, icon: Icon }) => (
                    <div
                        key={label}
                        className="flex min-w-0 items-center justify-between border-r border-b border-gray-100 px-3 py-2"
                    >
                        <div className="flex min-w-0 items-center gap-1.5 text-gray-500">
                            <Icon size={13} />

                            <span className="truncate text-[11px]">{label}</span>
                        </div>

                        <span className="ml-2 shrink-0 text-xs font-semibold text-gray-800 tabular-nums">
                            {value}
                        </span>
                    </div>
                ))}
            </div>

            {/* Empty values */}

            {statistics.valid && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-gray-100 bg-gray-50/60 px-3 py-2 text-[10px] text-gray-400">
                    <span>
                        Empty objects:{" "}
                        <strong className="font-medium text-gray-600">
                            {statistics.emptyObjects}
                        </strong>
                    </span>

                    <span>
                        Empty arrays:{" "}
                        <strong className="font-medium text-gray-600">
                            {statistics.emptyArrays}
                        </strong>
                    </span>
                </div>
            )}
        </section>
    );
}
