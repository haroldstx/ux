const { Publicaciones } = require("../models");

const createNewPublicacion = async (req, res) => {
  console.log("Body de la funcion:", req.body);
  if (
    !req.body.titulo ||
    !req.body.contenido ||
    Object.keys(req.body).length === 0
  ) {
    return res
      .status(400)
      .json({ message: "El título o el contenido no pueden estar vacíos" });
  } else {
    try {
      const newPublicacion = await Publicaciones.create(req.body);
      return res.status(201).json({
        status: "Created",
        message: "Publicación Creada",
        data: newPublicacion,
      });
    } catch (error) {
      console.error("createNewPublicacion error:", error);
      return res.status(500).json({
        status: "Pedo del servidor",
        message: error && error.message ? error.message : String(error),
      });
    }
  }
};

module.exports = {
  createNewPublicacion,
};
