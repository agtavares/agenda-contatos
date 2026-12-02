
import * as SQLite from 'expo-sqlite';

// Abre ou cria o banco de dados
const db = SQLite.openDatabaseSync('agenda.db');

// Cria a tabela de contatos
export function inicializarBanco() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS contatos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      telefone TEXT NOT NULL,
      email TEXT NOT NULL
    );
  `);
}

// CREATE - Cadastrar contato
export function inserirContato(nome, telefone, email) {
  db.runSync(
    'INSERT INTO contatos (nome, telefone, email) VALUES (?, ?, ?)',
    [nome, telefone, email]
  );
}

// READ - Listar contatos
export function listarContatos() {
  return db.getAllSync(
    'SELECT * FROM contatos ORDER BY nome COLLATE NOCASE'
  );
}

// UPDATE - Atualizar contato
export function atualizarContato(id, nome, telefone, email) {
  db.runSync(
    'UPDATE contatos SET nome = ?, telefone = ?, email = ? WHERE id = ?',
    [nome, telefone, email, id]
  );
}

// DELETE - Excluir contato
export function removerContato(id) {
  db.runSync(
    'DELETE FROM contatos WHERE id = ?',
    [id]
  );
}
