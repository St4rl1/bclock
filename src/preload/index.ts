import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close'),
  onFocus: (callback: (focused: boolean) => void) =>
    ipcRenderer.on('window-focus', (_, focused) => callback(focused)),
  getAlarms: () => ipcRenderer.invoke('get-alarms'),
  saveAlarms: (alarms) => ipcRenderer.invoke('save-alarms', alarms),
  onAlarmsChanged: (callback: () => void) =>
    ipcRenderer.on('alarms-changed', () => callback()),
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
