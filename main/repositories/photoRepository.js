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

  findNotTagged() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM photos WHERE tags IS NULL ORDER BY takeDate DESC', [], (err, rows) => {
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

  findPaged(page = 1, pageSize = 20, filters = {}) {
    return new Promise((resolve, reject) => {
      const { search = '', tags = [] } = filters;
      const whereClauses = [];
      const params = [];

      if (search.trim().length > 0) {
        whereClauses.push('tags LIKE ?');
        params.push(`%${search.trim()}%`);
      }

      if (Array.isArray(tags) && tags.length > 0) {
        const tagClauses = tags.map(() => 'tags LIKE ?');
        whereClauses.push(`(${tagClauses.join(' OR ')})`);
        tags.forEach((tag) => params.push(`%${String(tag).trim()}%`));
      }

      const whereStatement = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
      const countQuery = `SELECT COUNT(*) as total FROM photos ${whereStatement}`;

      db.get(countQuery, params, (err, countResult) => {
        if (err) {
          reject(err);
          return;
        }

        const total = countResult.total;
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        const query = `
          SELECT * FROM photos 
          ${whereStatement}
          ORDER BY takeDate DESC 
          LIMIT ? OFFSET ?
        `;

        db.all(query, [...params, pageSize, offset], (err, rows) => {
          if (err) {
            reject(err);
            return;
          }

          resolve({
            data: rows || [],
            page: Math.max(1, page),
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
        db.run('DELETE FROM photos', (err) => {
          if (err) return reject(err);
        });

        db.run('VACUUM', (err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    });
  },

  updateTags(hash, tags) {
    return new Promise((resolve, reject) => {
      db.run('UPDATE photos SET tags = ? WHERE hash = ?', [tags, hash], function(err) {
        if (err) reject(err);
        else resolve(this.changes);
      });
    });
  }
};