import { JSX } from "react";

import { FaDatabase, FaUnlock, FaSlackHash, FaMarkdown } from "react-icons/fa";
import { TbJson, TbToml, TbFileTypeXml, TbCsv, TbRegex, TbFileDiff } from "react-icons/tb";

import { IoDocumentLock } from "react-icons/io5";
import { SiYaml } from "react-icons/si";
import { RxIdCard } from "react-icons/rx";
import { SiNicehash, SiCurseforge } from "react-icons/si";
import { LiaTextWidthSolid } from "react-icons/lia";
import { BiLogoTypescript } from "react-icons/bi";

import SidebarButton from "@components/layouts/SidebarButton";

const sidebarButtons = [
    {
        title: "Data",
        icon: <FaDatabase size={15} />,
        submenu: [
            { title: "Converters", path: "/converters", icon: <TbFileDiff size={15} /> },
            { title: "Diff", path: "/diff", icon: <TbFileDiff size={15} /> },
            { title: "Json", path: "/json", icon: <TbJson size={15} /> },
            { title: "Yaml", path: "/yaml", icon: <SiYaml size={15} /> },
            { title: "CSV", path: "/csv", icon: <TbCsv size={15} /> },
            { title: "Toml", path: "/toml", icon: <TbToml size={15} /> },
            { title: "XML", path: "/xml", icon: <TbFileTypeXml size={15} /> },
            { title: "Regex", path: "/regex", icon: <TbRegex size={15} /> },
            { title: "Markdown", path: "/markdown", icon: <FaMarkdown size={15} /> },
            { title: "Slug", path: "/slug", icon: <LiaTextWidthSolid size={15} /> },
            { title: "TypeScript", path: "/typescript", icon: <BiLogoTypescript size={15} /> }
        ]
    },

    {
        title: "Security",
        icon: <FaUnlock size={15} />,
        submenu: [
            { title: "JWT", path: "/jwt", icon: <IoDocumentLock size={15} /> },
            { title: "Hash", path: "/hash", icon: <FaSlackHash size={15} /> },
            { title: "UUID", path: "/uuid", icon: <RxIdCard size={15} /> },
            { title: "Base64", path: "/base64", icon: <SiNicehash size={15} /> }
        ]
    }
];

export default function Sidebar(): JSX.Element {
    return (
        <aside className="flex h-full w-52 shrink-0 flex-col border-r border-gray-200">
            <div className="flex shrink-0 items-center gap-2 border-b border-gray-300 p-4">
                <SiCurseforge size={25} />
                <h2 className="font-bold">CodeSmith</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                {sidebarButtons.map((button, index) => (
                    <SidebarButton
                        key={index}
                        icon={button.icon}
                        title={button.title}
                        submenu={button?.submenu}
                    />
                ))}
            </div>
        </aside>
    );
}
