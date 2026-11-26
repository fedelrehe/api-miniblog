# 🤖 Documentación de Uso de IA - API MiniBlog

Este documento detalla cómo se utilizó inteligencia artificial (**Gemini**) como asistente de apoyo técnico, debugging y documentación durante el desarrollo y despliegue de **API MiniBlog**.

## 🎯 Rol de la IA en el proyecto
La IA se utilizó como herramienta de consulta y acompañamiento (pair programming), manteniendo siempre la validación manual del código, las pruebas en entorno local/producción y la comprensión de cada cambio implementado.

---

## 🛠️ Áreas de aplicación

### 1. Configuración y Debugging de Despliegue (Railway)
- **Problema:** La API devolvía `502 Bad Gateway` ("Application failed to respond") al consultar el dominio público de Railway.
- **Uso de IA:** Interpretación de los **Deploy Logs** de Railway, donde se identificó que el servidor escuchaba en el puerto `8080` mientras que el *Public Networking* apuntaba a otro puerto.
- **Resolución:** Ajuste del *Target Port* a `8080` en la configuración de Railway y verificación inmediata con respuesta `200 OK`.

### 2. Testing y Configuración de Postman
- **Problema:** Errores de conexión (`ECONNREFUSED 127.0.0.1:3000`), variables sin nombrar en entornos (`ENV005`) y confusión entre respuestas de ejemplo generadas por OpenAPI y peticiones reales.
- **Uso de IA:** Guía paso a paso para separar correctamente los entornos **`Local`** y **`Railway`** mediante la variable `{{baseUrl}}` y validar los endpoints reales contra la nube.

### 3. Ejecución de Tests Automatizados
- **Uso de IA:** Interpretación de la salida de Jest con `dotenv` (`injected env (2) from .env` mostrado en `console.error`) para confirmar que no se trataba de un fallo del código sino de un aviso informativo de la librería.

### 4. Documentación y Buenas Prácticas de Repositorio
- **Uso de IA:** 
  - Actualización de `docs/openapi.yaml` para incluir el servidor de producción de Railway junto al de desarrollo local.
  - Redacción y estructuración del `README.md` principal con instrucciones reproducibles de instalación, variables de entorno y tabla de endpoints.
  - Revisión de `git status` y ajuste de `.gitignore` para excluir carpetas locales generadas por Postman (`.postman/`, `postman/`).
  - Armado de una checklist de control final basada en la rúbrica de evaluación.

---

## ✅ Validación y control de calidad
Todas las sugerencias fueron verificadas de forma independiente mediante:
- Pruebas manuales de endpoints CRUD y manejo de errores en **Postman** contra el entorno de producción en Railway.
- Ejecución de la suite de tests automatizados (`npm test`).
- Revisión del estado del repositorio y archivos sensibles (`.env` excluido y `.env.example` incluido) en **GitHub**.