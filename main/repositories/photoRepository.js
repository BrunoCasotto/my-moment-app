import db from '../db/connection.js';

export const photoRepository = {
  findAll() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM photos ORDER BY indexed_at DESC', [], (err, rows) => {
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
          INSERT OR REPLACE INTO photos (hash, filepath, filename, size) 
          VALUES (?, ?, ?, ?)
        `);

        photos.forEach(p => stmt.run([p.hash, p.filepath, p.filename, p.size]));
        
        stmt.finalize();
        db.run("COMMIT", (err) => err ? reject(err) : resolve(photos.length));
      });
    });
  },

  findPaged(page = 1, pageSize = 20) {
  return new Promise((resolve, reject) => {
    const offset = (page - 1) * pageSize;
    
    // LIMIT define quantos buscar, OFFSET define a partir de qual registro
    const query = `
      SELECT * FROM photos 
      ORDER BY indexed_at DESC 
      LIMIT ? OFFSET ?
    `;

    db.all(query, [pageSize, offset], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
},
};