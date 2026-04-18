const Comentario = require('../models/Comentario');

// ─── CRIAR COMENTÁRIO ─────────────────────────────────────────────────────────
// POST /api/comentarios
// Body: { animeId, nome?, email?, nota, texto }
const criarComentario = async (req, res) => {
  try {
    const { animeId, nome, email, nota, texto } = req.body;

    const novoComentario = await Comentario.create({
      animeId,
      nome,   // opcional — vai usar o default "Anônimo" se não vier
      email,  // opcional — vai salvar null se não vier
      nota,
      texto,
    });

    return res.status(201).json(novoComentario);
  } catch (error) {
    // Mongoose lança ValidationError quando os campos required faltam
    if (error.name === 'ValidationError') {
      const mensagens = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ erro: mensagens });
    }
    return res.status(500).json({ erro: 'Erro interno ao criar comentário' });
  }
};

// ─── LISTAR COMENTÁRIOS DE UM ANIME ──────────────────────────────────────────
// GET /api/comentarios/:animeId
// Retorna todos os comentários de um anime, do mais recente ao mais antigo
const listarPorAnime = async (req, res) => {
  try {
    const { animeId } = req.params;

    const comentarios = await Comentario.find({ animeId })
      .sort({ createdAt: -1 }); // -1 = mais recente primeiro

    return res.json(comentarios);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao buscar comentários' });
  }
};

// ─── DELETAR COMENTÁRIO ───────────────────────────────────────────────────────
// DELETE /api/comentarios/:id
// Remove um comentário pelo _id do MongoDB
const deletarComentario = async (req, res) => {
  try {
    const { id } = req.params;

    const comentario = await Comentario.findByIdAndDelete(id);

    if (!comentario) {
      return res.status(404).json({ erro: 'Comentário não encontrado' });
    }

    return res.json({ mensagem: 'Comentário removido com sucesso' });
  } catch (error) {
    // ID inválido (não é um ObjectId válido do MongoDB)
    if (error.name === 'CastError') {
      return res.status(400).json({ erro: 'ID inválido' });
    }
    return res.status(500).json({ erro: 'Erro ao deletar comentário' });
  }
};

module.exports = {
  criarComentario,
  listarPorAnime,
  deletarComentario,
};
