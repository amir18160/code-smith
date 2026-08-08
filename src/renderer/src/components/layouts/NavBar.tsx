import React from "react";

import { IoClose } from "react-icons/io5";
import { FaRegWindowMinimize } from "react-icons/fa";
import { FiMaximize } from "react-icons/fi";
import { IoMdSettings } from "react-icons/io";
import { FaRegMoon } from "react-icons/fa";
import { SiCurseforge } from "react-icons/si";

export default function NavBar(): React.JSX.Element {
    return (
        <nav
            id="nav-bar"
            className="flex flex-row-reverse items-center justify-between bg-orange-300 p-2.5"
        >
            <div className="flex items-center gap-1">
                <button className="nav-button" onClick={() => window.electron.windowMinimize()}>
                    <FaRegWindowMinimize size={20} />
                </button>
                <button className="nav-button" onClick={() => window.electron.windowMaximize()}>
                    <FiMaximize size={23} />
                </button>
                <button className="nav-button" onClick={() => window.electron.windowClose()}>
                    <IoClose size={30} />
                </button>
            </div>

            <div className="flex shrink-0 items-center gap-2">
                <SiCurseforge size={15} />
                <h2 className="text-xs font-bold">CodeSmith</h2>
            </div>

            <div className="flex items-center gap-1">
                <button className="nav-button">
                    <FaRegMoon size={20} />
                </button>
                <button className="nav-button">
                    <IoMdSettings size={25} />
                </button>
            </div>
        </nav>
    );
}
