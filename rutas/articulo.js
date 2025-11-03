const express = require("express");
const multer = require("multer");
const ArticuloControlador = require("../controladores/articulo");

const router = express.Router();

// Configuración de almacenamiento
const almacenamiento = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './imagenes/articulos/'); // Cambié "distination" por "destination"
    },
    filename: (req, file, cb) => {
        cb(null, "articulo_" + Date.now() + "_" + file.originalname); // Cambié "files" por "file"
    }
});

const subidas = multer({ storage: almacenamiento });

//RUTAS DE PRUEBA.
router.get("/ruta-de-prueba", ArticuloControlador.prueba);
router.get("/curso", ArticuloControlador.curso);

//RUTA PARA AGUARDAR.
router.post("/crear",ArticuloControlador.crear);

//RUTA DE FILTROS
router.get("/articulos/ultimos/:cantidad?", ArticuloControlador.conseguirArticulos);  // Ruta para obtener los últimos artículos
router.get("/articulo/:id", ArticuloControlador.uno);  // Ruta para obtener un artículo por ID

//RUTA DE ELIMINACIONES
router.delete("/articulo/:id", ArticuloControlador.borrar);  // Ruta para obtener un artículo por ID

//RUTA DE EDITAR.
router.put("/articulo/:id", ArticuloControlador.editar);  // Ruta para obtener un artículo por ID

// Ruta de subir imagen
router.post("/subir-imagen/:id", [subidas.single("file0")], ArticuloControlador.subir);

module.exports = router;


