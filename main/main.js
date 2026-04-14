const { app, BrowserWindow } = require('electron');
const path = require('path');
// O require agora funciona 100% com o better-sqlite3
// const Database = require('better-sqlite3'); 

app.disableHardwareAcceleration();

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Em desenvolvimento, carrega a URL do Vite
  win.loadURL('http://localhost:5173');
}

app.whenReady().then(createWindow);

// Fecha o processo corretamente ao dar Ctrl+C no terminal
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// import { app, BrowserWindow, ipcMain, dialog } from 'electron';
// import path from 'node:path';
// import started from 'electron-squirrel-startup';
// const fs = require('fs');

// // Handle creating/removing shortcuts on Windows when installing/uninstalling.
// if (started) {
//   app.quit();
// }

// const createWindow = () => {
//   // Create the browser window.
//   const mainWindow = new BrowserWindow({
//     width: 1000,
//     height: 700,
//     webPreferences: {
//       preload: path.join(__dirname, 'preload.js'),
//       webSecurity: false //temporary
//     },
//   });

//   // and load the index.html of the app.
//   if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
//     mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
//   } else {
//     mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
//   }

//   mainWindow.webContents.openDevTools();
// };

// ipcMain.handle('select-folder', async () => {
//   const { canceled, filePaths } = await dialog.showOpenDialog({
//     properties: ['openDirectory']
//   });

//   if (canceled) return [];

//   const folderPath = filePaths[0];
  
//   // Varredura básica (recomendo usar uma biblioteca como 'glob' ou 'readdirp' para recursão)
//   const files = fs.readdirSync(folderPath);
//   const images = files.filter(file => 
//     ['.jpg', '.jpeg', '.png', '.webp'].includes(path.extname(file).toLowerCase())
//   ).map(file => ({
//     filename: file,
//     filepath: path.join(folderPath, file),
//     size: fs.statSync(path.join(folderPath, file)).size
//     // Aqui você futuramente adicionaria o takeDate extraído do EXIF
//   }));

//   return images;
// });

// app.on('window-all-closed', () => {
//   if (process.platform !== 'darwin') {
//     app.quit();
//   }
// });

// process.on('SIGINT', () => {
//   console.log('Recebido SIGINT. Fechando janelas...');
//   app.quit();
// });

// process.on('SIGTERM', () => {
//   app.quit();
// });

// app.whenReady().then(() => {
//   createWindow();
//   app.on('activate', () => {
//     if (BrowserWindow.getAllWindows().length === 0) {
//       createWindow();
//     }
//   });
// });
