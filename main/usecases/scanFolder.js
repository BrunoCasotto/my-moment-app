import path from 'node:path';
import fs from 'node:fs';
import exifParser from 'exif-parser';

export const scanFolder = (filePaths) => {
  try {
    const folderPath = filePaths[0];
    const files = fs.readdirSync(folderPath);

    const images = files.filter(file => 
      ['.jpg', '.jpeg', '.avif'].includes(path.extname(file).toLowerCase())
    ).map(file => {
      const fullPath = path.join(folderPath, file);
      const stats = fs.statSync(fullPath);
      
      let takeDate = null;

      try {
        const buffer = Buffer.alloc(65535);
        const fd = fs.openSync(fullPath, 'r');
        fs.readSync(fd, buffer, 0, 65535, 0);
        fs.closeSync(fd);

        const parser = exifParser.create(buffer);
        const result = parser.parse();

        if (result.tags && result.tags.DateTimeOriginal) {
          takeDate = new Date(result.tags.DateTimeOriginal * 1000).toISOString();
        }
      } catch (exifError) {
        takeDate = stats.birthtime.toISOString();
      }


      return {
        hash: fullPath,
        filename: file,
        filepath: fullPath,
        size: stats.size,
        takeDate: takeDate || stats.birthtime.toISOString()
      };
    });

    return images;
  } catch (error) {
    console.log('Error scanning folder:', error);
    return [];
  }
}