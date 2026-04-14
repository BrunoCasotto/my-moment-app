// src/main/repositories/settingsRepository.js
import db from '../db/connection.js';

export const settingsRepository = {
  set(key, value) {
    return new Promise((resolve, reject) => {
      // Convertemos para String para garantir que o SQLite aceite (JSON.stringify ajuda se for objeto)
      const val = typeof value === 'string' ? value : JSON.stringify(value);
      db.run(
        'INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)',
        [key, val],
        (err) => err ? reject(err) : resolve()
      );
    });
  },

  get(key) {
    return new Promise((resolve, reject) => {
      db.get('SELECT value FROM settings WHERE key = ?', [key], (err, row) => {
        if (err) reject(err);
        else resolve(row ? row.value : null);
      });
    });
  }
};