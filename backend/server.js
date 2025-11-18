const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com o Postgres
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "saep_db",
  password: "1234",
  port: 5432
});

// LOGIN
app.post("/login", async (req, res) => {
  const { username, senha } = req.body;

  const result = await pool.query(
    "SELECT * FROM usuarios WHERE username = $1 AND senha = $2",
    [username, senha]
  );

  if (result.rows.length === 0) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  res.json({ message: "Login OK", usuario: result.rows[0] });
});


// LISTAR MATERIAIS
app.get("/materiais", async (req, res) => {
  const result = await pool.query("SELECT * FROM materiais ORDER BY nome ASC");
  res.json(result.rows);
});

// CADASTRAR MATERIAL
app.post("/materiais", async (req, res) => {
  const { nome, descricao, quantidade, minimo } = req.body;

  await pool.query(`
    INSERT INTO materiais (nome, descricao, quantidade, minimo)
    VALUES ($1, $2, $3, $4)
  `, [nome, descricao, quantidade, minimo]);

  res.json({ message: "Material cadastrado!" });
});

// MOVIMENTAÇÃO
app.post("/movimentar", async (req, res) => {
  const { usuario_id, material_id, tipo, quantidade } = req.body;

  // registra
  await pool.query(`
    INSERT INTO movimentacoes (usuario_id, material_id, tipo, quantidade)
    VALUES ($1, $2, $3, $4)
  `, [usuario_id, material_id, tipo, quantidade]);

  // atualiza o estoque
  if (tipo === "emprestimo") {
    await pool.query(`
      UPDATE materiais SET quantidade = quantidade - $1 WHERE id = $2
    `, [quantidade, material_id]);
  } else {
    await pool.query(`
      UPDATE materiais SET quantidade = quantidade + $1 WHERE id = $2
    `, [quantidade, material_id]);
  }

  res.json({ message: "Movimentação registrada!" });
});

// Iniciar servidor
app.listen(3001, () => {
  console.log("API rodando na porta 3001");
});
