const pool = require('../config/db');

const getAllPosts = async () => {
    const result = await pool.query('SELECT * FROM posts ORDER BY id ASC');
    return result.rows;
};

const getPostById = async (id) => {
    const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
    return result.rows[0];
};

const getPostsByAuthorId = async (authorId) => {
    const query = `
    SELECT
        p.id, p.title, p.content, p.published, p.created_at,
        a.id AS author_id, a.name AS author_name, a.email AS author_email, a.bio AS author_bio
    FROM posts p
    INNER JOIN authors a ON p.author_id = a.id
    WHERE p.author_id = $1
    ORDER BY p.id ASC
    `;
    const result = await pool.query(query, [authorId]);
    return result.rows;
};

const createPost = async ({ title, content, author_id, published }) => {
    const result = await pool.query(
        'INSERT INTO posts (title, content, author_id, published) VALUES ($1, $2, $3, $4) RETURNING *',
        [title, content, author_id, published ?? false]
    );
    return result.rows[0];
};

const updatePost = async (id, { title, content, published }) => {
    const result = await pool.query(
        'UPDATE posts SET title = $1, content = $2, published = $3 WHERE id = $4 RETURNING *',
        [title, content, published ?? false, id]
    );
    return result.rows[0];
};

const deletePost = async (id) => {
    const result = await pool.query(
        'DELETE FROM posts WHERE id = $1 RETURNING *',
        [id]
    );
    return result.rows[0];
};

module.exports = {
    getAllPosts,
    getPostById,
    getPostsByAuthorId,
    createPost,
    updatePost,
    deletePost,
};

