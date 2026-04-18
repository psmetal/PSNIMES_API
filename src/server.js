// Carrega as variáveis do arquivo .env (ex: MONGO_URI, PORT)
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const comentariosRoutes = require('./routes/comentarios');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/psnimes';

// ─── MIDDLEWARES ──────────────────────────────────────────────────────────────
// Permite que o front-end (outro domínio/porta) acesse a API
app.use(cors());

// Faz o Express entender JSON no corpo das requisições
app.use(express.json());

// ─── ROTAS ────────────────────────────────────────────────────────────────────
// Todas as rotas de comentários ficam sob /api/comentarios
app.use('/api/comentarios', comentariosRoutes);

// Rota raiz — útil para checar se a API está no ar
app.get('/', (req, res) => {
  res.json({ mensagem: 'PSNIMES API está rodando!' });
});

// ─── CONEXÃO COM MONGODB E START DO SERVIDOR ──────────────────────────────────
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB conectado');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Erro ao conectar no MongoDB:', err.message);
    process.exit(1); // Encerra o processo se não conseguir conectar
  });
