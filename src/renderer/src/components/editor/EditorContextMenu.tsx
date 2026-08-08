import { JSX } from "react";

import {
    FiCopy,
    FiScissors,
    FiClipboard,
    FiTrash2,
    FiCheckSquare,
    FiCornerUpLeft,
    FiCornerUpRight,
    FiCode,
    FiMinimize2
} from "react-icons/fi";

export interface ContextMenuPosition {
    x: number;
    y: number;
}

interface EditorContextMenuProps {
    position: ContextMenuPosition;

    canUndo: boolean;
    canRedo: boolean;

    onCopy: () => void;
    onCut: () => void;
    onPaste: () => void;
    onDelete: () => void;
    onSelectAll: () => void;

    onUndo: () => void;
    onRedo: () => void;

    onFormat: () => void;
    onMinify: () => void;

    onClose: () => void;
}

interface MenuItemProps {
    icon: React.ReactNode;
    label: string;

    shortcut?: string;

    disabled?: boolean;

    danger?: boolean;

    onClick: () => void;
}

function MenuItem({
    icon,
    label,
    shortcut,
    disabled = false,
    danger = false,
    onClick
}: MenuItemProps): JSX.Element {
    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={`
        w-full
        flex
        items-center
        gap-3
        px-3
        py-2
        text-sm
        text-left
        rounded-md
        transition-colors

        ${
            disabled
                ? "opacity-40 cursor-not-allowed"
                : danger
                  ? "hover:bg-red-50 hover:text-red-600"
                  : "hover:bg-gray-100"
        }
      `}
        >
            <span className="w-4 flex justify-center text-gray-500">{icon}</span>

            <span className="flex-1">{label}</span>

            {shortcut && <span className="text-xs text-gray-400">{shortcut}</span>}
        </button>
    );
}

export default function EditorContextMenu({
    position,

    canUndo,
    canRedo,

    onCopy,
    onCut,
    onPaste,
    onDelete,
    onSelectAll,

    onUndo,
    onRedo,

    onFormat,
    onMinify,

    onClose
}: EditorContextMenuProps): JSX.Element {
    function execute(action: () => void): void {
        action();
        onClose();
    }

    return (
        <div
            className="
        fixed
        z-9999
        w-64
        rounded-lg
        border
        border-gray-200
        bg-white
        p-1
        shadow-xl
        select-none
      "
            style={{
                left: position.x,
                top: position.y
            }}
            onContextMenu={(event) => {
                event.preventDefault();
            }}
        >
            <MenuItem
                icon={<FiCornerUpLeft />}
                label="Undo"
                shortcut="Ctrl+Z"
                disabled={!canUndo}
                onClick={() => execute(onUndo)}
            />

            <MenuItem
                icon={<FiCornerUpRight />}
                label="Redo"
                shortcut="Ctrl+Y"
                disabled={!canRedo}
                onClick={() => execute(onRedo)}
            />

            <div className="my-1 border-t border-gray-100" />

            <MenuItem
                icon={<FiScissors />}
                label="Cut"
                shortcut="Ctrl+X"
                onClick={() => execute(onCut)}
            />

            <MenuItem
                icon={<FiCopy />}
                label="Copy"
                shortcut="Ctrl+C"
                onClick={() => execute(onCopy)}
            />

            <MenuItem
                icon={<FiClipboard />}
                label="Paste"
                shortcut="Ctrl+V"
                onClick={() => execute(onPaste)}
            />

            <MenuItem
                icon={<FiTrash2 />}
                label="Delete"
                shortcut="Del"
                danger
                onClick={() => execute(onDelete)}
            />

            <MenuItem
                icon={<FiCheckSquare />}
                label="Select All"
                shortcut="Ctrl+A"
                onClick={() => execute(onSelectAll)}
            />

            <div className="my-1 border-t border-gray-100" />

            <MenuItem icon={<FiCode />} label="Format JSON" onClick={() => execute(onFormat)} />

            <MenuItem
                icon={<FiMinimize2 />}
                label="Minify JSON"
                onClick={() => execute(onMinify)}
            />
        </div>
    );
}
