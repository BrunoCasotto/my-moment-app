import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanFolder } from './scanFolder.js';
import { photoRepository } from './repositories/photoRepository.js';
import { settingsRepository } from './repositories/settingsRepository.js';
import { runMigrations } from './db/migrations.js';

// --- EMULAÇÃO DO __dirname (Necessário em ESM) ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Importante desativar antes do ready
app.disableHardwareAcceleration();

function createWindow() {
  const win = new BrowserWindow({
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false
    }
  });

  if (!app.isPackaged) {
    win.loadURL('http://localhost:5173');
  } else {
    const indexPath = path.join(__dirname, '..', 'dist', 'index.html');
    win.loadFile(indexPath);
  }
}

app.whenReady().then(async () => {
  try {
    await runMigrations();
    console.log('Infraestrutura de banco pronta.');
    createWindow()
  } catch (error) {
    console.error('Falha crítica ao iniciar banco:', err);
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Seu IPC Handle
ipcMain.handle('select-folder', async () => {
  try {
    
    const { canceled, filePaths } = await dialog.showOpenDialog({
      properties: ['openDirectory']
    });
  
    if (canceled) return [];
  
    const selectedPath = filePaths[0];
  
    //varre a pasta
    const images = scanFolder(filePaths);

    // Persiste a config
    const previousPath = await settingsRepository.get('root_folder');
    console.log('pr', previousPath, selectedPath)
    if (previousPath !== selectedPath) {
      // Atualiza a pasta
      await settingsRepository.set('root_folder', selectedPath);
      // Reseta a pasta
      await photoRepository.resetPhotos();
      // Salva no banco de dados
      if (images.length > 0) {
        const savedCount = await photoRepository.saveBatch(images)
        console.log(`${savedCount} fotos processadas/atualizadas no banco.`);
      }
    }
      
    return selectedPath;
  } catch (error) {
    console.log('selectFolder::Error', error);
    return '';
  }
});

ipcMain.handle('get-previous-images', async (_event, { page, pageSize }) => {
  try {
    const files = await photoRepository.findPaged(page, pageSize);
    return files;
  } catch (error) {
    console.error('Erro no handler get-previous-images:', error);
    return [];
  }
})