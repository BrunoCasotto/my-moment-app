import sqlite3 from 'sqlite3';
import path from 'node:path';
import fs from 'node:fs';
import { app } from 'electron';

class PhotoDatabase {
  constructor() {
    try {
      const dbDir = path.join(app.getPath('userData'), 'db');
      if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

      const dbPath = path.join(dbDir, 'photos.db');

      // O .verbose() ajuda muito no debug
      this.db = new (sqlite3.verbose().Database)(dbPath, (err) => {
        if (err) console.error('Erro ao abrir banco:', err.message);
        else console.log('SQLite conectado em:', dbPath);
      });

      this.createTable();
    } catch (error) {
      console.log("Error no Constructor:", error);
    }
  }

  createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS photos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filepath TEXT UNIQUE,
        filename TEXT,
        size INTEGER,
        indexed_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `;
    this.db.run(query);
  }

  // Transformado em Promise para facilitar o seu IPC no main.js
  savePhotos(photos) {
    return new Promise((resolve, reject) => {
      // No sqlite3 padrão, transações são feitas via comandos SQL
      this.db.serialize(() => {
        this.db.run("BEGIN TRANSACTION");

        const stmt = this.db.prepare(`
          INSERT OR IGNORE INTO photos (filepath, filename, size) 
          VALUES (?, ?, ?)
        `);

        photos.forEach((photo) => {
          stmt.run([photo.filepath, photo.filename, photo.size]);
        });

        stmt.finalize();

        this.db.run("COMMIT", (err) => {
          if (err) {
            this.db.run("ROLLBACK");
            reject(err);
          } else {
            resolve(photos.length);
          }
        });
      });
    });
  }

  getImages() {
    return new Promise((resolve, reject) => {
      const query = `SELECT id, filepath, filename, size, indexed_at FROM photos ORDER BY indexed_at DESC`;

      this.db.all(query, [], (err, rows) => {
        if (err) {
          console.error('Erro ao buscar imagens:', err.message);
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }
}

export const photoDb = new PhotoDatabase();