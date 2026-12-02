// ===== ATIVIDADE 3 — Backend: API da Biblioteca de Filmes =====
// Node.js + Express + Mongoose (MongoDB)

require("dotenv").config();   // lê o arquivo .env (MONGO_URI, PORT)

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middlewares: cors libera acesso de outras origens (o app do celular)
// express.json faz o Express entender corpos de requisição em JSON
app.use(cors());
app.use(express.json());

// ----- Modelo da entidade Filme (o "M" do CRUD vive aqui) -----
const Filme = mongoose.model(
  "Filme",
  new mongoose.Schema(
    {
      titulo: { type: String, required: true },   // obrigatório
      ano: Number,
      genero: String,
      nota: { type: Number, min: 0, max: 10 },
      assistido: { type: Boolean, default: false },
    },
    { timestamps: true }  // cria createdAt/updatedAt automaticamente
  )
);

// ----- Conexão com o MongoDB -----
// Passe a string de conexão via variável de ambiente MONGO_URI,
// ou use o MongoDB local (mongodb://localhost:27017)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/biblioteca-filmes")
  .then(() => console.log("✅ MongoDB conectado"))
  .catch((erro) => console.error("❌ Erro ao conectar no MongoDB:", erro.message));

// ----- CRUD -----

// Rota raiz: só para conferir se a API está no ar
app.get("/", (req, res) => {
  res.json({ api: "Biblioteca de Filmes", status: "ok", banco: mongoose.connection.readyState === 1 ? "conectado" : "desconectado" });
});

// CREATE — cadastra um filme
app.post("/filmes", async (req, res) => {
  try {
    const filme = await Filme.create(req.body);
    res.status(201).json(filme);   // 201 = "criado com sucesso"
  } catch (erro) {
    res.status(400).json({ erro: erro.message });   // ex.: título faltando
  }
});

// READ — lista todos os filmes (mais recentes primeiro)
app.get("/filmes", async (req, res) => {
  try {
    const filmes = await Filme.find().sort({ createdAt: -1 });
    res.json(filmes);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// READ — busca um filme pelo id
app.get("/filmes/:id", async (req, res) => {
  try {
    const filme = await Filme.findById(req.params.id);
    if (!filme) return res.status(404).json({ erro: "Filme não encontrado" });
    res.json(filme);
  } catch (erro) {
    res.status(400).json({ erro: "Id inválido" });
  }
});

// UPDATE — edita um filme pelo id
app.put("/filmes/:id", async (req, res) => {
  try {
    const filme = await Filme.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!filme) return res.status(404).json({ erro: "Filme não encontrado" });
    res.json(filme);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
});

// DELETE — exclui um filme pelo id
app.delete("/filmes/:id", async (req, res) => {
  try {
    const filme = await Filme.findByIdAndDelete(req.params.id);
    if (!filme) return res.status(404).json({ erro: "Filme não encontrado" });
    res.status(204).end();   // 204 = "sucesso, sem conteúdo pra devolver"
  } catch (erro) {
    res.status(400).json({ erro: "Id inválido" });
  }
});

// ----- Sobe o servidor -----
const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
  console.log("🚀 API rodando em http://localhost:" + PORTA);
});
