import { useEffect, useRef, useState, JSX } from "react";

import CodeMirror from "@uiw/react-codemirror";

import { json } from "@codemirror/lang-json";

import { EditorView } from "@codemirror/view";

import { undo, redo, selectAll, copyLineDown } from "@codemirror/commands";
import EditorContextMenu, { ContextMenuPosition } from "./EditorContextMenu";

interface Props {
    value: string;

    onChange: (value: string) => void;

    height?: string;

    dark?: boolean;
}

export default function CodeEditor({
    value,

    onChange,

    height = "500px",

    dark = false
}: Props): JSX.Element {
    const viewRef = useRef<EditorView | null>(null);

    const [contextMenu, setContextMenu] = useState<ContextMenuPosition | null>(null);

    useEffect(() => {
        function handleClick(): void {
            setContextMenu(null);
        }

        window.addEventListener("click", handleClick);

        return () => {
            window.removeEventListener("click", handleClick);
        };
    }, []);

    function getView(): EditorView | null {
        return viewRef.current;
    }

    function runCommand(command: typeof undo): void {
        const view = getView();

        if (!view) return;

        command(view);
    }

    function formatJson(): void {
        const view = getView();

        if (!view) return;

        try {
            const parsed = JSON.parse(view.state.doc.toString());

            const formatted = JSON.stringify(parsed, null, 2);

            view.dispatch({
                changes: {
                    from: 0,
                    to: view.state.doc.length,
                    insert: formatted
                }
            });
        } catch {
            // Invalid JSON.
            // Don't change anything.
        }
    }

    function minifyJson(): void {
        const view = getView();

        if (!view) return;

        try {
            const parsed = JSON.parse(view.state.doc.toString());

            const minified = JSON.stringify(parsed);

            view.dispatch({
                changes: {
                    from: 0,
                    to: view.state.doc.length,
                    insert: minified
                }
            });
        } catch {
            // Invalid JSON.
        }
    }

    function deleteSelection(): void {
        const view = getView();

        if (!view) return;

        const selection = view.state.selection.main;

        if (selection.empty) return;

        view.dispatch({
            changes: {
                from: selection.from,
                to: selection.to,
                insert: ""
            }
        });

        view.focus();
    }

    function handleContextMenu(event: MouseEvent): void {
        event.preventDefault();

        event.stopPropagation();

        /*
         * Keep the menu inside the window.
         */

        const menuWidth = 256;
        const menuHeight = 380;

        let x = event.clientX;
        let y = event.clientY;

        if (x + menuWidth > window.innerWidth) {
            x = window.innerWidth - menuWidth - 8;
        }

        if (y + menuHeight > window.innerHeight) {
            y = window.innerHeight - menuHeight - 8;
        }

        setContextMenu({
            x,
            y
        });
    }

    const extensions = [
        json(),

        EditorView.lineWrapping,

        EditorView.domEventHandlers({
            contextmenu: handleContextMenu
        })
    ];

    return (
        <div className="relative">
            <div className="overflow-hidden rounded-xl border border-gray-200">
                <CodeMirror
                    value={value}

                    height={height}

                    extensions={extensions}

                    onChange={onChange}

                    onCreateEditor={(view) => {
                        viewRef.current = view;
                    }}

                    theme={dark ? "dark" : "light"}

                    basicSetup={{
                        lineNumbers: true,
                        foldGutter: true,
                        highlightActiveLine: true,
                        autocompletion: true,
                        searchKeymap: true
                    }}
                />
            </div>

            {contextMenu && (
                <EditorContextMenu
                    position={contextMenu}
                    canUndo={
                        true
                        // getView()?.state.history.canUndo ||
                        // getView()?.state.history.canRedo
                    }
                    canRedo={true}
                    onCopy={() => runCommand(copyLineDown)}
                    onCut={() => console.log("cut")}
                    onPaste={() => console.log("paste")}
                    onDelete={deleteSelection}
                    onSelectAll={() => runCommand(selectAll)}
                    onUndo={() => runCommand(undo)}
                    onRedo={() => runCommand(redo)}
                    onFormat={formatJson}
                    onMinify={minifyJson}
                    onClose={() => setContextMenu(null)}
                />
            )}
        </div>
    );
}
