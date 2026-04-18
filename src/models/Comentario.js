const mongoose = require('mongoose');

// Schema define a estrutura dos documentos no MongoDB
const ComentarioSchema = new mongoose.Schema(
  {
    // ID do anime — vem da URL do front (ex: 3 em /anime/3)
    animeId: {
      type: String,
      required: [true, 'animeId é obrigatório'],
      trim: true,
    },

    // Nome do usuário — opcional (campo "Seu nome" do formulário)
    nome: {
      type: String,
      trim: true,
      maxlength: [80, 'Nome muito longo'],
      default: 'Anônimo', // se não preencher, salva como Anônimo
    },

    // E-mail do usuário — opcional (campo "Seu e-mail" do formulário)
    email: {
      type: String,
      trim: true,
      lowercase: true, // salva sempre em minúsculo
      maxlength: [150, 'E-mail muito longo'],
      default: null,
    },

    // Nota de 1 a 5 estrelas
    nota: {
      type: Number,
      required: [true, 'nota é obrigatória'],
      min: [1, 'Nota mínima é 1'],
      max: [5, 'Nota máxima é 5'],
    },

    // Texto do comentário
    texto: {
      type: String,
      required: [true, 'texto é obrigatório'],
      trim: true,
      maxlength: [1000, 'Comentário muito longo (máx 1000 caracteres)'],
    },
  },
  {
    // Adiciona automaticamente createdAt e updatedAt
    timestamps: true,
  }
);

module.exports = mongoose.model('Comentario', ComentarioSchema);
