/* eslint-disable @typescript-eslint/no-explicit-any */
import * as yaml from "js-yaml";

export function parseYAML(value: string): any {
    return yaml.load(value);
}

export function stringifyYAML(value: any): string {
    return yaml.dump(value);
}
