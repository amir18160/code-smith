/* eslint-disable @typescript-eslint/no-explicit-any */
import { XMLParser, XMLBuilder } from "fast-xml-parser";

const parser = new XMLParser({
    ignoreAttributes: false
});

const builder = new XMLBuilder({
    ignoreAttributes: false,
    format: true
});

export function parseXML(value: string): any {
    return parser.parse(value);
}

export function stringifyXML(value: any): string {
    return builder.build(value);
}
