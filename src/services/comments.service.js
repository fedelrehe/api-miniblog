const pool = require('../config/db');

const getCommentsByPostId = async (postId) => {
    const query = `
    SELECT
        c.id, c.content, c.created_at,
        a.id as author_id, a.name as author_name
    FROM comments c
    JOIN authors a ON c.author_id = a.id
    WHERE c.post_id = $1
    ORDER BY c.created_at ASC
    `;
    const result = await pool.query(query, [postId]);
    return result.rows;
};

const createComment = async ({ content, author_id, post_id }) => {
    const result = await pool.query(
        'INSERT INTO comments (content, author_id, post_id) VALUES ($1, $2, $3) RETURNING *',
        [content, author_id, post_id]
    );
    return result.rows[0];
}

module.exports = {
    getCommentsByPostId,
    createComment,
};
