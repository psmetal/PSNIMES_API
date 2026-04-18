const { Router } = require('express');
const {
  criarComentario,
  listarPorAnime,
  deletarComentario,
} = require('../controllers/comentariosController');

const router = Router();

// POST   /api/comentarios            → salva um novo comentário
router.post('/', criarComentario);

// GET    /api/comentarios/:animeId   → lista todos os comentários do anime
router.get('/:animeId', listarPorAnime);

// DELETE /api/comentarios/:id        → remove um comentário pelo _id
router.delete('/:id', deletarComentario);

module.exports = router;
