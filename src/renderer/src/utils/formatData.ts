import * as yaml from "js-yaml";
import { XMLBuilder, XMLParser } from "fast-xml-parser";

export type Format = "json" | "yaml" | "xml" | "text";

const xmlParser = new XMLParser({
    ignoreAttributes: false
});

const xmlBuilder = new XMLBuilder({
    ignoreAttributes: false,
    format: true,
    indentBy: "  "
});

export function formatData(value: string, format: Format): string {
    if (format === "text") {
        return value;
    }

    if (!value.trim()) {
        return value;
    }

    switch (format) {
        case "json": {
            const parsed = JSON.parse(value);

            return JSON.stringify(parsed, null, 2);
        }

        case "yaml": {
            const parsed = yaml.load(value);

            return yaml.dump(parsed, {
                indent: 2,
                lineWidth: -1,
                noRefs: true
            });
        }

        case "xml": {
            const parsed = xmlParser.parse(value);

            return xmlBuilder.build(parsed);
        }

        default:
            return value;
    }
}
