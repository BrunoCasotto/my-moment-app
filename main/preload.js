const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  scanFolder: () => ipcRenderer.invoke('select-folder'),
  getPreviousImages: (args) => ipcRenderer.invoke('get-previous-images', args),
  getAvailableTags: () => ipcRenderer.invoke('get-available-tags'),
  getOllamaStatus: () => ipcRenderer.invoke('get-ollama-status'),
  aiScan: () => ipcRenderer.invoke('ai-scan'),
  getAiScanStatus: () => ipcRenderer.invoke('get-ai-scan-status'),
  pauseAiScan: () => ipcRenderer.invoke('pause-ai-scan')
});