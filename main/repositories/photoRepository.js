import db from '../db/connection.js';

export const photoRepository = {
  findAll() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM photos ORDER BY takeDate DESC', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  saveBatch(photos) {
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run("BEGIN TRANSACTION");
        const stmt = db.prepare(`
          INSERT OR REPLACE INTO photos (hash, filepath, filename, size, takeDate) 
          VALUES (?, ?, ?, ?, ?)
        `);
        
        photos.forEach(p => stmt.run([p.hash, p.filepath, p.filename, p.size, p.takeDate]));

        stmt.finalize();
        db.run("COMMIT", (err) => err ? reject(err) : resolve(photos.length));
      });
    });
  },

  findPaged(page = 1, pageSize = 20) {
    return new Promise((resolve, reject) => {
      // Primeiro busca o total de registros
      db.get('SELECT COUNT(*) as total FROM photos WHERE tags IS NOT NULL AND tags != ""', [], (err, countResult) => {
        if (err) {
          reject(err);
          return;
        }

        const total = countResult.total;
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        // Depois busca a página específica
        const query = `
          SELECT * FROM photos 
          ORDER BY takeDate DESC 
          LIMIT ? OFFSET ?
        `;

        db.all(query, [pageSize, offset], (err, rows) => {
          if (err) {
            reject(err);
            return;
          }

          // Retorna objeto de paginação formatado
          resolve({
            data: rows || [],
            page: Math.max(1, page), // Garante que page >= 1
            pageSize,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
          });
        });
      });
    });
  },

  async resetPhotos() {
    return new Promise((resolve, reject) => {
      db.serialize(() => {
        // 1. Deleta todos os registros
        db.run('DELETE FROM photos', (err) => {
          if (err) return reject(err);
        });

        // 3. Compacta o arquivo do banco para economizar espaço
        db.run('VACUUM', (err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    });
  },

  updateTags(hash, tags) {
    return new Promise((resolve, reject) => {
      console.log(`Atualizando tags para hash ${hash}: ${tags}`);
      db.run('UPDATE photos SET tags = ? WHERE hash = ?', [tags, hash], function(err) {
        if (err) reject(err);
        else resolve(this.changes);
      });
    });
  }
};