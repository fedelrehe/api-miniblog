const authorsService = require('../services/authors.service');

const getAll = async (req, res) => {
    try {
        const authors = await authorsService.getAllAuthors();
        res.status(200).json(authors);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los autores' });
    }
};

const getById = async (req, res) => {
    try {
        const author = await authorsService.getAuthorById(req.params.id);
        if (!author) {
            return res.status(404).json({ error: 'Autor no encontrado' });
        }
        res.status(200).json(author);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el autor' });
    }
};

const create = async (req, res) => {
    try {
        const { name, email, bio } = req.body;
        if (!name || !name.trim() || !email || !email.trim()) {
            return res.status(400).json({ error: 'Los campos name y email son obligatorios' });
        }

        const newAuthor = await authorsService.createAuthor({
            name: name.trim(),
            email: email.trim(),
            bio,
        });
        res.status(201).json(newAuthor);
    } catch (error) {
        if (error.code === '23505') { // Unique violation
            return res.status(400).json({ error: 'El correo electrónico ya está en uso' });
        }
        res.status(500).json({ error: 'Error al crear el autor' });
    }
};  

const update = async (req, res) => {
    try {
        const { name, email, bio } = req.body;

        if (!name || !name.trim() || !email || !email.trim()) {
            return res.status(400).json({ error: 'Los campos name y email son obligatorios' });
        }

        const updatedAuthor = await authorsService.updateAuthor(req.params.id, {
            name: name.trim(),
            email: email.trim(),
            bio,
        });

        if (!updatedAuthor) {
            return res.status(404).json({ error: 'Autor no encontrado' });
        }

        res.status(200).json(updatedAuthor);
    } catch (error) {
        if (error.code === '23505') { // Unique violation
            return res.status(400).json({ error: 'El correo electrónico ya está en uso' });
        }
        res.status(500).json({ error: 'Error al actualizar el autor' });
    }
};

const remove = async (req, res) => {
    try {
        const deletedAuthor = await authorsService.deleteAuthor(req.params.id);
        if (!deletedAuthor) {
            return res.status(404).json({ error: 'Autor no encontrado' });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Error interno al eliminar el autor' });
    }
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
};

