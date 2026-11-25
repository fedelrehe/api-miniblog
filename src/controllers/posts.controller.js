const postsService = require('../services/posts.service');

const getAll = async (req, res) => {
    try {
        const posts = await postsService.getAllPosts();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Error interno al obtener los posts' });
    }
};

const getById = async (req, res) => {
    try {
        const post = await postsService.getPostById(req.params.id);
        if (!post) {
            return res.status(404).json({ error: 'Post no encontrado' });
        }
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ error: 'Error interno al obtener el post' });
    }
};

const getByAuthor = async (req, res) => {
    try {
        const posts = await postsService.getPostsByAuthorId(req.params.authorId);
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Error interno al obtener los posts del autor' });
    }
};

const create = async (req, res) => {
    try {
        const { title, content, author_id, published } = req.body;
        if (!author_id || !title || !title.trim() || !content || !content.trim()) {
            return res.status(400).json({ error: 'Los campos author_id, title y content son obligatorios' });
        }

        const newPost = await postsService.createPost({
            title: title.trim(),
            content: content.trim(),
            author_id,
            published,
        });
        res.status(201).json(newPost);
    } catch (error) {
        if (error.code === '23503') { // Foreign key violation
            return res.status(400).json({ error: 'El author_id proporcionado no existe' });
        }
        res.status(500).json({ error: 'Error interno al crear el post' });
    }
};

const update = async (req, res) => {
    try {
        const { title, content, published } = req.body;
        if (!title || !title.trim() || !content || !content.trim()) {
            return res.status(400).json({ error: 'Los campos title y content son obligatorios' });
        }

        const updatedPost = await postsService.updatePost(req.params.id, {
            title: title.trim(),
            content: content.trim(),
            published,
        });

        if (!updatedPost) {
            return res.status(404).json({ error: 'Post no encontrado' });
        }

        res.status(200).json(updatedPost);
    } catch (error) {
        res.status(500).json({ error: 'Error interno al actualizar el post' });
    }
};

const remove = async (req, res) => {
    try {
        const deletedPost = await postsService.deletePost(req.params.id);
        if (!deletedPost) {
            return res.status(404).json({ error: 'Post no encontrado' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Error interno al eliminar el post' });
    }
};

module.exports = {
    getAll,
    getById,
    getByAuthor,
    create,
    update,
    remove
};

