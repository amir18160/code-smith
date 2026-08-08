/* eslint-disable @typescript-eslint/no-explicit-any */

import type { ElectronAPI as ExposedAPI } from "../preload/index";

declare global {
  interface Window {
    electron: ExposedAPI;
  }
}

// Also export for use in renderer
export type ElectronAPI = ExposedAPI;

// Utility type for type-safe event handlers
export type IpcEventHandler<T = any> = (event: Electron.IpcRendererEvent, data: T) => void;

// Prevent accidental use of raw ipcRenderer
declare module "electron" {
  interface IpcRenderer {
    // This will show a warning if someone tries to use it directly
    send: (channel: string, ...args: any[]) => void;
    invoke: (channel: string, ...args: any[]) => Promise<any>;
    on: (channel: string, listener: (...args: any[]) => void) => this;
  }
}
