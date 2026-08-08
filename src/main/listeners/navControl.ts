import { BrowserWindow, ipcMain } from "electron";

function setupNavControl(): void {
    console.log("setting nav control in main");

    ipcMain.on("window:close", (event) => {
        console.log("close event received");

        const window = BrowserWindow.fromWebContents(event.sender);

        if (window && !window.isDestroyed()) {
            window.close();
        }
    });

    ipcMain.on("window:minimize", (event) => {
        const window = BrowserWindow.fromWebContents(event.sender);
        if (window && !window.isDestroyed()) {
            window.minimize();
        }
    });

    ipcMain.on("window:maximize", (event) => {
        const window = BrowserWindow.fromWebContents(event.sender);
        if (window && !window.isDestroyed()) {
            if (window.isMaximized()) {
                window.unmaximize();
            } else {
                window.maximize();
            }
        }
    });
}

export { setupNavControl };
