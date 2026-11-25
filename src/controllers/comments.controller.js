const commentsService = require('../services/comments.service');

const getByPost = async (req, res) => {
    try {
        const comments = await commentsService.getCommentsByPostId(req.params.postId);
        res.status(200).json(comments);
    } catch (error) {
        res.status(500).json({ error: 'Error interno al obtener los comentarios' });
    }
};

const create = async (req, res) => {
    try {
        const { content, author_id, post_id } = req.body;
        if (!content || !content.trim() || !author_id || !post_id) {
            return res.status(400).json({ error: 'Los campos content, author_id y post_id son obligatorios' });
        }

        const newComment = await commentsService.createComment({
            content: content.trim(),
            author_id,
            post_id
        });
        res.status(201).json(newComment);
    } catch (error) {
      if (error.code === '23503') { // Foreign key violation
            return res.status(400).json({ error: 'El author_id o post_id proporcionado no existe' });
        }  
        res.status(500).json({ error: 'Error interno al crear el comentario' });
    }
};

module.exports = {
    getByPost,
    create
};