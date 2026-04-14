import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanFolder } from './scanFolder.js';
import { photoDb } from './database.js';

// --- EMULAÇÃO DO __dirname (Necessário em ESM) ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Importante desativar antes do ready
app.disableHardwareAcceleration();

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      // Agora o path.join vai funcionar com o __dirname emulado
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false
    }
  });

  win.loadURL('http://localhost:5173');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Seu IPC Handle
ipcMain.handle('select-folder', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openDirectory']
  });

  if (canceled) return [];

  // 1. Varre a pasta (sua lógica atual)
  const images = scanFolder(filePaths);

  // 2. Salva no banco de dados
  if (images.length > 0) {
    const savedCount = await photoDb.savePhotos(images);
    console.log(`${savedCount} fotos processadas/atualizadas no banco.`);
  }

  return images;
});

ipcMain.handle('get-previous-images', async () => {
  try {
    const images = await photoDb.getImages();
    return images;
  } catch (error) {
    console.error('Erro no handler get-previous-images:', error);
    return [];
  }
})