-- Insertar autores de prueba
INSERT INTO authors (name, email, bio) VALUES
('Ana García', 'ana@devspark.com', 'Desarrolladora Full Stack y amante del café.'),
('Lucas Pérez', 'lucas@devspark.com', 'Especialista en bases de datos y arquitectura backend.');

-- Insertar posts de prueba (asumiendo IDs 1 y 2 para los autores)
INSERT INTO posts (author_id, title, content, published) VALUES
(1, 'Introducción a Node.js y Express', 'Express nos permite levantar servidores REST de forma rápida y minimalista.', true),
(1, 'Por qué usar consultas parametrizadas', 'Evitar SQL Injection es el primer paso hacia un backend seguro.', true),
(2, 'Modelado relacional en PostgreSQL', 'Las claves foráneas garantizan que nuestros datos siempre tengan sentido.', false);

-- Insertar comentarios de prueba
INSERT INTO comments (post_id, author_id, content) VALUES
(1, 2, '¡Excelente resumen para arrancar con el proyecto!'),
(2, 2, 'Fundamental usar $1, $2 con el driver pg.');