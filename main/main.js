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
    width: '1000',
    height: 800,
    webPreferences: {
      // Agora o path.join vai funcionar com o __dirname emulado
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false
    }
  });

  if (!app.isPackaged) {
    win.loadURL('http://localhost:5173');
  } else {
    // Caminho para o index.html gerado pelo 'npm run build' do Vite
    const indexPath = path.join(__dirname, '..', 'dist', 'index.html');
    console.log("Buscando HTML em:", indexPath);
    win.loadFile(indexPath);
  }

  // win.loadURL('http://localhost:5173');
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
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ['openDirectory']
  });

  if (canceled) return [];

  const selectedPath = filePaths[0];
    
  // Persiste a config
  await settingsRepository.set('root_folder', selectedPath);

  //varre a pasta
  const images = scanFolder(filePaths);

  // 2. Salva no banco de dados
  if (images.length > 0) {
    const savedCount = await photoRepository.saveBatch(images)
    console.log(`${savedCount} fotos processadas/atualizadas no banco.`);
  }
    
  return selectedPath;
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