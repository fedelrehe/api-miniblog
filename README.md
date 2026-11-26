# 📝 API MiniBlog - DevSpark

API RESTful desarrollada con **Node.js**, **Express** y **PostgreSQL** para gestionar un miniblog con autores, publicaciones y comentarios. Incluye consultas SQL parametrizadas, validaciones de datos, tests de integración, documentación OpenAPI 3.0 y despliegue en la nube.

## 🌐 API en Producción (Railway)

- **URL Base:** `https://api-miniblog-production-4e3a6270.up.railway.app`
- **Health Check:** `GET https://api-miniblog-production-4e3a6270.up.railway.app/health`
- **Autores:** `GET https://api-miniblog-production-4e3a6270.up.railway.app/authors`

---

## 🛠️ Tecnologías Utilizadas

- **Runtime & Framework:** Node.js, Express
- **Base de Datos:** PostgreSQL (`pg` con consultas parametrizadas)
- **Testing:** Supertest
- **Documentación:** OpenAPI 3.0 (`docs/openapi.yaml`) y Postman
- **Despliegue:** Railway

---

## 📂 Estructura del Proyecto

```text
api-miniblog/
├── db/
│   ├── setup.sql          # Creación de tablas y relaciones
│   └── seed.sql           # Datos iniciales de prueba
├── docs/
│   └── openapi.yaml       # Especificación OpenAPI 3.0
├── src/                   # Rutas, controladores y configuración de DB
├── tests/                 # Pruebas automatizadas con Supertest
├── .env.example           # Plantilla de variables de entorno
├── index.js               # Punto de entrada del servidor
└── package.json