/* eslint-disable @typescript-eslint/no-explicit-any */

export function parseJSON(value: string): any {
    return JSON.parse(value);
}

export function stringifyJSON(value: any): string {
    return JSON.stringify(value, null, 2);
}
