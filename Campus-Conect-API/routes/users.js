/**
 * @swagger
 * components:
 *   schemas:
 *     Usuarios:
 *       type: object
 *       required:
 *         - id
 *         - nombre
 *         - apellido
 *         - correo
 *         - password
 *         - carrera
 *         - foto
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado del usuario
 *         nombre:
 *           type: string
 *           description: Nombre del usuario
 *         apellido:
 *           type: string
 *           description: Apellido del usuario
 *         correo:
 *           type: string
 *           description: Correo del usuario
 *         password:
 *           type: string
 *           description: Contraseña segura del usuario
 *         carrera:
 *           type: string
 *           description: Carrera del usuario
 *         foto:
 *           type: string
 *           description: Imagen del perfil del usuario
 */

/**
 * @swagger
 * tags:
 *   - name: Usuarios
 *     description: API endpoints para usuarios
 *
 * /users/:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 description: Nombre del usuario
 *               apellido:
 *                 type: string
 *                 description: Apellido del usuario
 *               correo:
 *                 type: string
 *                 description: Correo del usuario
 *               password:
 *                 type: string
 *                 description: Contraseña del usuario
 *               carrera:
 *                 type: string
 *                 description: Carrera del usuario
 *               foto:
 *                 type: string
 *                 description: Imagen de perfil del usuario
 *             required:
 *               - nombre
 *               - apellido
 *               - correo
 *               - password
 *               - carrera
 *               - foto
 *     responses:
 *       201:
 *         description: Usuario creado con éxito.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Usuarios'
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Usuarios:
 *       type: object
 *       required:
 *         - id
 *         - nombre
 *         - apellido
 *         - correo
 *         - password
 *         - carrera
 *         - foto
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado del usuario
 *         nombre:
 *           type: string
 *           description: Nombre del usuario
 *         apellido:
 *           type: string
 *           description: Apellido del usuario
 *         correo:
 *           type: string
 *           description: Correo del usuario
 *         password:
 *           type: string
 *           description: Contraseña del usuario
 *         carrera:
 *           type: string
 *           description: Carrera del usuario
 *         foto:
 *           type: string
 *           description: Imagen de perfil del usuario
 */

/**
 * @swagger
 * tags:
 *   - name: Usuarios
 *     description: Endpoints de gestión de usuarios
 */

/**
 * @swagger
 * /users/:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 description: Nombre del usuario
 *               apellido:
 *                 type: string
 *                 description: Apellido del usuario
 *               correo:
 *                 type: string
 *                 description: Correo electrónico
 *               password:
 *                 type: string
 *                 description: Contraseña del usuario
 *               carrera:
 *                 type: string
 *                 description: Carrera del usuario
 *               foto:
 *                 type: string
 *                 description: Imagen de perfil
 *             required:
 *               - nombre
 *               - apellido
 *               - correo
 *               - password
 *               - carrera
 *               - foto
 *     responses:
 *       201:
 *         description: Usuario creado con éxito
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
 *                   $ref: '#/components/schemas/Usuarios'
 *       400:
 *         description: Email o contraseña vacíos
 *       409:
 *         description: El correo ya existe
 *       500:
 *         description: Error interno del servidor
 */

/**
 * @swagger
 * /users/:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de todos los usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Usuarios'
 *       400:
 *         description: No existen usuarios en la base de datos
 *       500:
 *         description: Error interno del servidor
 */

var express = require("express");
var router = express.Router();

const useController = require("../controllers/users");

router.post("/new", useController.createNewUser);
router.get("/get", useController.getUsers);

module.exports = router;
