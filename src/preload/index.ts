import { contextBridge, ipcRenderer } from "electron";

export interface ElectronAPI {
    // Two-way communication (invoke/handle)
    ping: () => Promise<string>;
    getUserData: () => Promise<{ id: string; name: string }>;
    saveSettings: (settings: { theme: string; notifications: boolean }) => Promise<void>;

    // One-way communication (send/on) - use sparingly
    windowMinimize: () => void;
    windowMaximize: () => void;
    windowClose: () => void;

    // Event listeners (for receiving from main)
    onUpdateAvailable: (callback: (version: string) => void) => void;
    removeUpdateListener: () => void;
}

// Helper to safely expose methods with validation
const exposeAPI = {
    // Two-way IPC with validation
    ping: () => {
        return ipcRenderer.invoke("ping");
    },

    getUserData: () => {
        return ipcRenderer.invoke("user:getData");
    },

    saveSettings: (settings: { theme: string; notifications: boolean }) => {
        // Input validation
        if (!settings || typeof settings !== "object") {
            throw new Error("Invalid settings object");
        }
        if (settings.theme && typeof settings.theme !== "string") {
            throw new Error("Theme must be a string");
        }
        if (typeof settings.notifications !== "boolean") {
            throw new Error("Notifications must be a boolean");
        }
        return ipcRenderer.invoke("settings:save", settings);
    },

    // One-way communication
    windowMinimize: () => {
        ipcRenderer.send("window:minimize");
    },
    windowMaximize: () => {
        ipcRenderer.send("window:maximize");
    },
    windowClose: () => {
        ipcRenderer.send("window:close");
    },

    // Event listeners with cleanup
    onUpdateAvailable: (callback: (version: string) => void) => {
        if (typeof callback !== "function") {
            throw new Error("Callback must be a function");
        }
        ipcRenderer.on("update:available", (_, version) => callback(version));
    },

    removeUpdateListener: () => {
        ipcRenderer.removeAllListeners("update:available");
    }
};

// Expose the API
if (process.contextIsolated) {
    try {
        contextBridge.exposeInMainWorld("electron", exposeAPI);
    } catch (error) {
        console.error("Failed to expose Electron API:", error);
    }
} else {
    // Fallback for non-isolated context (not recommended)
    // @ts-ignore - window.electron doesn't exist yet
    window.electron = exposeAPI;
}
