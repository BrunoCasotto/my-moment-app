import path from 'node:path';
import fs from 'node:fs';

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

    console.log(images)

    return images;
  } catch (error) {
    console.log('Error', error)
    return [];
  }
}