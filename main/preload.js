const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  scanFolder: () => ipcRenderer.invoke('select-folder'),
  getPreviousImages: () => ipcRenderer.invoke('get-previous-images')
});