const express = require('express');
const pool = require('./config/db');

const app = express();

app.use(express.json());

const authorsRoutes = require('./routes/authors.routes');
app.use('/authors', authorsRoutes);

const postsRoutes = require('./routes/posts.routes');
app.use('/posts', postsRoutes);

const commentsRoutes = require('./routes/comments.routes');
// ...
app.use('/comments', commentsRoutes);

app.get('/health', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.status(200).json({
            status: 'OK',
            database: 'Conectada',
            serverTime: result.rows[0].now,
        });
    } catch (error) {
        res.status(500).json({
            status: 'Error',
            message: 'No se pudo conectar a la base de datos',
            error: error.message,
        });
    }
});

module.exports = app;