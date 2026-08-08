import MainWindowLayout from "@components/layouts/MainWindowLayout";
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";

import Welcome from "./pages/Welcome";
import ErrorPage from "./pages/ErrorPage";
import JsonUtilitiesPage from "./pages/data/JsonUtilitiesPage";
import ConverterPage from "./pages/data/ConverterPage";
import DiffPage from "./pages/data/DiffPage";

const router = createBrowserRouter([
    {
        path: "/",
        Component: MainWindowLayout,
        children: [
            {
                index: true,
                Component: Welcome
            },
            {
                path: "/json",
                Component: JsonUtilitiesPage
            },
            {
                path: "/converters",
                Component: ConverterPage
            },
            {
                path: "/diff",
                Component: DiffPage
            },
            {
                path: "/error",
                Component: ErrorPage
            },
            {
                path: "*",
                element: <Navigate to="/error" replace />
            }
        ]
    }
]);

function App(): React.JSX.Element {
    return (
        <>
            <RouterProvider router={router} />
        </>
    );
}

export default App;
