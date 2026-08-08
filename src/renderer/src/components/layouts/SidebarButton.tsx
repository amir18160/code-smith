import { JSX, useState } from "react";

import { LuChevronDown } from "react-icons/lu";
import { useNavigate } from "react-router";

interface IProps {
    icon: React.ReactNode;
    title: string;
    submenu?: { title: string; path?: string; icon?: React.ReactNode }[];
}

export default function SidebarButton({ icon, title, submenu }: IProps): JSX.Element {
    const [isExpanded, setIsExpanded] = useState(true);
    const navigate = useNavigate();

    let activePath: string | null = null;

    if (submenu) {
        submenu.forEach((item) => {
            if (item.path === window.location.pathname) {
                activePath = item.path;
            }
        });
    }

    return (
        <div className="flex-col items-center space-x-2 p-2 rounded-md cursor-pointer w-full">
            <div
                className={`flex gap-1 items-center hover:bg-gray-200 p-2 rounded-md justify-between ${activePath ? "bg-gray-200" : ""}`}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex gap-1 items-center">
                    {icon}
                    <span className="text-sm text-gray-600">{title}</span>
                </div>

                <LuChevronDown className={`${isExpanded ? "rotate-180" : "rotate-0"}`} />
            </div>

            {submenu && isExpanded && (
                <div className="ml-4 mt-1 space-y-1">
                    {submenu.map((item, index) => (
                        <button
                            onClick={() => navigate(item.path || "/error")}
                            key={index}
                            className={`block w-full text-left text-xs text-gray-600 hover:bg-gray-100 p-1.5 rounded-md ${item.path === activePath ? "bg-gray-200" : ""}`}
                        >
                            <div className="flex items-center">
                                {item.icon && <span className="mr-2">{item.icon}</span>}
                                {item.title}
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
