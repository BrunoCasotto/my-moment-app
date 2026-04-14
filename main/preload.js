const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  scanFolder: () => ipcRenderer.invoke('select-folder'),
  getPreviousImages: (args) => ipcRenderer.invoke('get-previous-images', args)
});