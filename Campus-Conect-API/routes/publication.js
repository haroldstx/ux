/**
 * @swagger
 * components:
 *   schemas:
 *     Publicaciones:
 *       type: object
 *       required:
 *         - usuarioId
 *         - titulo
 *         - contenido
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado de la publicación
 *         usuarioId:
 *           type: integer
 *           description: ID del usuario creador (FK hacia Usuarios.id)
 *         titulo:
 *           type: string
 *           description: Título de la publicación
 *         contenido:
 *           type: string
 *           description: Contenido de la publicación
 *         categorias:
 *           type: string
 *           description: Categorías separadas por coma
 *         fecha:
 *           type: string
 *           description: Fecha asociada a la publicación
 */

/**
 * @swagger
 * tags:
 *   - name: Publicaciones
 *     description: Endpoints para gestionar publicaciones
 */

/**
 * @swagger
 * /publicaciones/:
 *   post:
 *     summary: Crear una nueva publicación
 *     tags: [Publicaciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               usuarioId:
 *                 type: integer
 *                 description: ID del usuario creador
 *               titulo:
 *                 type: string
 *                 description: Título de la publicación
 *               contenido:
 *                 type: string
 *                 description: Contenido de la publicación
 *               categorias:
 *                 type: string
 *                 description: Categorías separadas por coma
 *               fecha:
 *                 type: string
 *                 description: Fecha de la publicación (ej. 2025-01-14)
 *             required:
 *               - usuarioId
 *               - titulo
 *               - contenido
 *     responses:
 *       201:
 *         description: Publicación creada con éxito
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Publicaciones'
 *       400:
 *         description: Título o contenido vacíos
 *       500:
 *         description: Error interno del servidor
 */

const router = require("express").Router();
const { createNewPublicacion } = require("../controllers/publicacion");

router.post("/new", createNewPublicacion);

module.exports = router;
