const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/db');

describe('API MiniBlog - Tests de Endpoints Críticos', () => {
    afterAll(async () => {
        await pool.end();
    });

    describe('GET /authors', () => {
        it('debería devolver un status 200 y un array de autores', async () => {
            const res = await request(app).get('/authors');
            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
        });
    });

    describe('GET /authors/:id', () => {
        it('debería devolver un status 404 si el autor no existe', async () => {
            const res = await request(app).get('/authors/99999');
            expect(res.statusCode).toBe(404);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('POST /authors', () => {
        it('debería devolver un status 400 si falta el campo name o email', async () => {
            const res = await request(app).post('/authors').send({ name: 'Test Author' });
            expect(res.statusCode).toBe(400);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('GET /posts', () => {
        it('debería devolver un status 200 y un array de posts', async () => {
            const res = await request(app).get('/posts');
            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
        });
    });

    describe('POST /posts', () => {
        it('debería devolver un status 400 si falta el campo title, content o authorId', async () => {
            const res = await request(app).post('/posts').send({ title: 'Sólo título' });
            expect(res.statusCode).toBe(400);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('GET /comments/post/:postId', () => {
        it('debería devolver un status 200 y un array de comentarios para un post existente', async () => {
            const res = await request(app).get('/comments/post/1'); // Asumiendo que el post con ID 1 existe
            expect(res.statusCode).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
        });
    });
});