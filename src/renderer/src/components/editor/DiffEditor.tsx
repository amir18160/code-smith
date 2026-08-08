import { JSX, useEffect, useRef } from "react";

import { MergeView } from "@codemirror/merge";

import { EditorState } from "@codemirror/state";

import { EditorView } from "@codemirror/view";

import { json } from "@codemirror/lang-json";

import { yaml } from "@codemirror/lang-yaml";

import { xml } from "@codemirror/lang-xml";
import { LanguageSupport } from "@codemirror/language";

export type DiffLanguage = "json" | "yaml" | "xml" | "text";

interface DiffEditorProps {
    original: string;
    modified: string;
    language?: DiffLanguage;
}

function getLanguageExtension(language: DiffLanguage): LanguageSupport | null {
    switch (language) {
        case "json":
            return json();

        case "yaml":
            return yaml();

        case "xml":
            return xml();

        case "text":
        default:
            return null;
    }
}

export default function DiffEditor({
    original,
    modified,
    language = "text"
}: DiffEditorProps): JSX.Element {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!containerRef.current) {
            return;
        }

        const languageExtension = getLanguageExtension(language);

        const extensions = [
            EditorView.lineWrapping,

            EditorState.readOnly.of(true),

            EditorView.theme({
                "&": {
                    height: "100%"
                },

                ".cm-scroller": {
                    overflow: "auto"
                },

                ".cm-content": {
                    minWidth: "0"
                }
            })
        ];

        if (languageExtension) {
            extensions.push(languageExtension);
        }

        const mergeView = new MergeView({
            parent: containerRef.current,

            a: {
                doc: original,
                extensions
            },

            b: {
                doc: modified,
                extensions
            }
        });

        return () => {
            mergeView.destroy();
        };
    }, [original, modified, language]);

    return (
        <div
            ref={containerRef}
            className="h-full w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white [&_.cm-editor]:max-w-full [&_.cm-editor]:min-w-0 [&_.cm-mergeView]:w-full [&_.cm-mergeView]:min-w-0 [&_.cm-mergeView_.cm-mergeViewEditor]:w-1/2 [&_.cm-mergeView_.cm-mergeViewEditor]:min-w-0"
        />
    );
}
