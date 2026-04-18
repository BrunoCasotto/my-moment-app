import db from '../db/connection.js';

export const tagsRepository = {
  findAll() {
    return new Promise((resolve, reject) => {
      db.all('SELECT name FROM tags ORDER BY name ASC', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows.map(row => row.name));
      });
    });
  },

  saveTags(tags) {
    if (!Array.isArray(tags)) {
      return Promise.resolve(0);
    }

    return new Promise((resolve, reject) => {
      db.serialize(() => {
        db.run('BEGIN TRANSACTION');
        const stmt = db.prepare('INSERT OR IGNORE INTO tags (name) VALUES (?)');

        tags.forEach((tag) => {
          const trimmed = String(tag).trim();
          if (trimmed.length > 0) {
            stmt.run(trimmed);
          }
        });

        stmt.finalize();
        db.run('COMMIT', (err) => (err ? reject(err) : resolve(tags.length)));
      });
    });
  },
};
