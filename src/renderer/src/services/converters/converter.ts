import { parseJSON, stringifyJSON } from "./json";

import { parseYAML, stringifyYAML } from "./yaml";

import { parseXML, stringifyXML } from "./xml";

export type Format = "json" | "yaml" | "xml";

const parsers = {
    json: parseJSON,

    yaml: parseYAML,

    xml: parseXML
};

const stringifiers = {
    json: stringifyJSON,

    yaml: stringifyYAML,

    xml: stringifyXML
};

export function convert(input: string, from: Format, to: Format): string {
    if (from === to) return input;

    const object = parsers[from](input);

    return stringifiers[to](object);
}
