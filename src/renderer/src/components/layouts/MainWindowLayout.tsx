import { JSX } from "react";
import { Outlet } from "react-router";

import NavBar from "@renderer/components/layouts/NavBar";
import Sidebar from "@components/layouts/Sidebar";

export default function MainWindowLayout(): JSX.Element {
    return (
        <div className="flex h-screen flex-col overflow-hidden">
            {/* Always visible */}
            <NavBar />

            {/* Everything below the navbar */}
            <main className="flex min-h-0 flex-1">
                {/* Sidebar */}
                <Sidebar />

                <div className="flex-1 overflow-y-auto p-4">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
