import db from './connection.js';

const migrations = [
  {
    id: 1,
    name: 'create_settings_table',
    sql: `
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `
  },
  {
    id: 3,
    name: 'create_photos_table',
    sql: `
      CREATE TABLE IF NOT EXISTS photos (
        hash TEXT PRIMARY KEY,
        filepath TEXT NOT NULL,
        filename TEXT NOT NULL,
        takeDate TEXT, -- A coluna que faltava
        size INTEGER,
        indexed_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `
  },
  {
    id: 4,
    name: 'add_tags_column_to_photos',
    sql: `
      ALTER TABLE photos ADD COLUMN tags TEXT;
    `
  },
  {
    id: 5,
    name: 'create_tags_table',
    sql: `
      CREATE TABLE IF NOT EXISTS tags (
        name TEXT PRIMARY KEY
      );
    `
  },
  {
    id: 6,
    name: 'normalize_tags_to_lowercase',
    sql: `
      CREATE TEMP TABLE temp_tags AS SELECT DISTINCT LOWER(name) as name FROM tags;
      DELETE FROM tags;
      INSERT INTO tags (name) SELECT name FROM temp_tags;
      DROP TABLE temp_tags;
    `
  }
];

export const runMigrations = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // 1. Criar a tabela que controla as migrações já executadas
      db.run(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
          id INTEGER PRIMARY KEY,
          name TEXT NOT NULL,
          applied_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
      `);

      // 2. Verificar quais migrações já foram aplicadas
      db.all(`SELECT id FROM schema_migrations`, [], (err, rows) => {
        if (err) return reject(err);

        const appliedIds = rows.map(row => row.id);
        const pending = migrations.filter(m => !appliedIds.includes(m.id));

        if (pending.length === 0) {
          console.log('Banco de dados está atualizado.');
          return resolve();
        }

        db.run("BEGIN TRANSACTION");

        try {
          pending.forEach(m => {
            console.log(`Aplicando migração: ${m.name}`);
            db.run(m.sql);
            db.run(`INSERT INTO schema_migrations (id, name) VALUES (?, ?)`, [m.id, m.name]);
          });

          db.run("COMMIT", (err) => {
            if (err) {
              db.run("ROLLBACK");
              reject(err);
            } else {
              console.log('Todas as migrações aplicadas com sucesso.');
              resolve();
            }
          });
        } catch (error) {
          db.run("ROLLBACK");
          reject(error);
        }
      });
    });
  });
};