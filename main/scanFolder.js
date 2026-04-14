import db from './sqlite.database'
const fs = require('fs');
import path from 'node:path';

export const scanFolder = (filePaths) => {
  try {
    const folderPath = filePaths[0];
  
    // Varredura básica (recomendo usar uma biblioteca como 'glob' ou 'readdirp' para recursão)
    const files = fs.readdirSync(folderPath);
    const images = files.filter(file => 
      ['.jpg', '.jpeg', '.png', '.webp'].includes(path.extname(file).toLowerCase())
    ).map(file => ({
      filename: file,
      filepath: path.join(folderPath, file),
      size: fs.statSync(path.join(folderPath, file)).size
      // Aqui você futuramente adicionaria o takeDate extraído do EXIF
    }));

    return images;
  } catch (error) {
    return [error]
  }
}