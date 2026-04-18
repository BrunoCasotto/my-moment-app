import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanFolder } from './usecases/scanFolder.js';
import { photoRepository } from './repositories/photoRepository.js';
import { settingsRepository } from './repositories/settingsRepository.js';
import { tagsRepository } from './repositories/tagsRepository.js';
import { runMigrations } from './db/migrations.js';
import { AiScanUsecase } from './usecases/aiScan.js';
import { GetCurrentTagsUsecase } from './usecases/getCurrentTags.js';

// --- EMULAÇÃO DO __dirname (Necessário em ESM) ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const aiScanUsecase = new AiScanUsecase();
const getCurrentTagsUsecase = new GetCurrentTagsUsecase();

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

const onReady = async () => {
  try {
    await runMigrations();
    console.log('Infraestrutura de banco pronta.');
    createWindow()
  } catch (error) {
    console.error('Falha crítica ao iniciar banco:', error);
  }
}

const onWindowAllClosed = () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
}

const onSelectFolder = async () => {
  try {
    const { canceled, filePaths } = await dialog.showOpenDialog({
      properties: ['openDirectory']
    });
  
    if (canceled) return [];
  
    const selectedPath = filePaths[0];
  
    //scan the folder
    const images = scanFolder(filePaths);

    // Persist the config
    const previousPath = await settingsRepository.get('root_folder');
    if (previousPath !== selectedPath) {
      // update folder on db
      await settingsRepository.set('root_folder', selectedPath);
      // clear photos on db (in future change this approach)
      await photoRepository.resetPhotos();
      // clear tags on db
      await tagsRepository.resetPhotos();
      // save new photos on db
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
}

const onGetPreviousImages = async (_event, { page, pageSize, search, tags } = {}) => {
  try {
    const files = await photoRepository.findPaged(page, pageSize, {
      search: search || '',
      tags: Array.isArray(tags) ? tags : [],
    });

    return files;
  } catch (error) {
    console.error('Erro no handler get-previous-images:', error);
    return [];
  }
}

const onGetAvailableTags = async () => {
  try {
    return await getCurrentTagsUsecase.execute();
  } catch (error) {
    console.error('Erro ao obter tags disponíveis:', error);
    return [];
  }
}

const onGetOllamaStatus = async () => {
  try {
    // Verificar se Ollama está rodando
    const versionResponse = await fetch('http://localhost:11434/api/version');
    if (!versionResponse.ok) {
      return { available: false, models: [] };
    }

    // Listar modelos disponíveis
    const tagsResponse = await fetch('http://localhost:11434/api/tags');
    if (!tagsResponse.ok) {
      return { available: true, models: [] };
    }

    const tagsData = await tagsResponse.json();
    const models = tagsData.models ? tagsData.models.map(model => model.name) : [];

    return { available: true, models };
  } catch (error) {
    console.error('Erro ao verificar status do Ollama:', error);
    return { available: false, models: [] };
  }
}

//run in background
const onAiScan = async (event, model) => {
  aiScanUsecase.startScan(model);
}

app.whenReady().then(onReady);

app.on('window-all-closed', onWindowAllClosed);

ipcMain.handle('select-folder', onSelectFolder);

ipcMain.handle('get-previous-images', onGetPreviousImages)

ipcMain.handle('get-available-tags', onGetAvailableTags)

ipcMain.handle('get-ollama-status', onGetOllamaStatus)

ipcMain.handle('ai-scan', onAiScan)

ipcMain.handle('get-ai-scan-status', () => aiScanUsecase.getStatus())

ipcMain.handle('pause-ai-scan', () => aiScanUsecase.pauseScan())