import sqlite3 from 'sqlite3';
import path from 'node:path';
import { app } from 'electron';

const dbPath = path.join(app.getPath('userData'), 'db', 'app.db');

// Instância única (Singleton)
const db = new (sqlite3.verbose().Database)(dbPath);

// Configurações globais do banco
db.serialize(() => {
  db.run('PRAGMA journal_mode = WAL'); // Evita o "database is locked"
  db.run('PRAGMA foreign_keys = ON');  // Habilita chaves estrangeiras
});

export default db;