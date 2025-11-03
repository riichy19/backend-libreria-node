//Requeridos para las librerias Validatos es una dependencia
//Articulos es el archivo que tenemos adentro de nuestra carperta modelos 
const validator = require("validator");
const Articulos = require("../modelos/Articulos");
const fs = require("fs");

//Constante de prueba, req es una solicitud del cliente y res es la respuesta 
const prueba = (req, res) => {
    //solicitud del cliente y la misma respuesta escrita 
    return res.status(200).json({
        mensaje: "soy un accion de prueba en mi controlador de articulos"
    });
}
//constante para ejecutar el endpoint
const curso = (req, res) =>{
    console.log("Se ha ejecutado el endpoint probando");
    return res.status(200).send([{
        curso: "Master en React",
        autor: "Victor Robles WEB",
        url: "google.com"
    },
    {
        curso: "Master en React",
        autor: "Victor Robles WEB",
        url: "youtube.com"
    },
    ]);

}
//creacion de la constantes y validaciones para los parametros
const crear = async (req, res) => {
    // Recoger los parámetros por POST para guardar
    let parametros = req.body;

    // Validar los datos
    try {//                                                                                            cantidad maxima de palabras
        let validar_titulo = !validator.isEmpty(parametros.titulo) && validator.isLength(parametros.titulo, {min: 5, max: 15});
        let validar_contenido = !validator.isEmpty(parametros.contenido);
        
        if (!validar_titulo || !validar_contenido) {
            throw new Error("No se ha enviado la información !!");
        }
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Faltan datos por enviar"
        });
    }

// Crear el objeto a guardar
const articulo = new Articulos(parametros);

    // Guardar el artículo en la base de datos
    try {
        const articuloGuardado = await articulo.save();

        // Devolver el artículo guardado en la respuesta
        return res.status(200).json({
            status: "success",
            articulo: articuloGuardado,
            mensaje: "¡Artículo creado con éxito!",
        });

    } catch (error) {
        // Manejar el error en caso de que no se guarde correctamente
        return res.status(400).json({
            status: "error",
            mensaje: "No se ha guardado el artículo",
        });
    }
};
//filtros del articulo 
const conseguirArticulos = async (req, res) => {
    try {
        
        // Ejecutar la consulta y esperar el resultado
        const articulos = await Articulos.find({}).sort({fecha: -1});//sort puede servir como ordenador de consulta en POSTMAN
        let consulta = Articulos.find({});
        
        if(req.params.utlimos){
            consulta.limit(2);
        }

        // Si no se encontraron artículos
        if (!articulos || articulos.length === 0) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se han encontrado artículos",
            });
        }

        // Devolver los artículos encontrados
        return res.status(200).json({
            status: "success",
            contador: articulos.length,
            articulos,
        });

    } catch (error) {
        // Manejar errores en la consulta
        return res.status(500).json({
            status: "error",
            mensaje: "Error al realizar la consulta",
        });
    }
};
//filtrar especificamente el articulo
const uno = async (req, res) => {
    try {
        // Recoger el ID por la URL
        let id = req.params.id;

        // Buscar el artículo por ID usando async/await
        const articulo = await Articulos.findById(id);

        // Si no se encuentra el artículo, devolver un error
        if (!articulo) {
            return res.status(404).json({
                status: "error",
                mensaje: "No se ha encontrado el artículo",
            });
        }

        // Devolver el artículo encontrado
        return res.status(200).json({
            status: "success",
            articulo
        });

    } catch (error) {
        // Manejar errores
        return res.status(500).json({
            status: "error",
            mensaje: "Error al buscar el artículo",
        });
    }
};
//constante para borrar el registros
const borrar = async (req, res) => {
    try {
        // Extrae el ID del artículo desde los parámetros de la solicitud
        const articulo_id = req.params.id;

        // Intenta encontrar y borrar el artículo por su ID
        const articuloBorrado = await Articulos.findOneAndDelete({ _id: articulo_id });

        // Si no se encontró el artículo, devolver un error
        if (!articuloBorrado) {
            return res.status(404).json({
                status: "error",
                mensaje: "El artículo no existe o ya fue eliminado"
            });
        }

        // Respuesta en caso de éxito
        return res.status(200).json({
            status: "success",
            articulo: articuloBorrado,
            mensaje: "Artículo borrado correctamente"
        });

    } catch (error) {
        // Manejo de errores
        return res.status(500).json({
            status: "error",
            mensaje: "Error al borrar el artículo",
            error: error.message
        });
    }
};

//CONSTANTE PARA PODER EDITAR UN REGISTRO.
const editar = async (req, res) => {
    let articuloId = req.params.id;

    // Recoger datos
    let parametros = req.body;

    // Validar los datos
    try {
        let validar_titulo = !validator.isEmpty(parametros.titulo) && validator.isLength(parametros.titulo, {min: 5, max: 15});
        let validar_contenido = !validator.isEmpty(parametros.contenido);

        if (!validar_titulo || !validar_contenido) {
            throw new Error("No se ha enviado la información !!");
        }
    } catch (error) {
        return res.status(400).json({
            status: "error",
            mensaje: "Faltan datos por enviar"
        });
    }

    try {
        // Buscar y actualizar artículo
        let articuloActualizado = await Articulos.findOneAndUpdate(
            { _id: articuloId },
            req.body,
            { new: true }
        );

        if (!articuloActualizado) {
            return res.status(500).json({
                status: "error",
                mensaje: "Error al actualizar"
            });
        }

        return res.status(200).json({
            status: "success",
            articulo: articuloActualizado
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al actualizar"
        });
    }
};

const subir = (req, res) => { 
    // Recoger el fichero de imagen subido
    console.log(req.file);

    // Nombre del archivo
    let nombreArchivo = req.file.originalname;

    // Dividir el nombre del archivo para obtener la extensión
    let archivo_split = nombreArchivo.split(".");
    let archivo_extension = archivo_split[archivo_split.length - 1].toLowerCase();

    // Comprobar que la extensión sea correcta
    if(archivo_extension !== "png" && archivo_extension !== "jpg" && 
        archivo_extension !== "jpeg" && archivo_extension !== "gif") {

        // Borrar archivo y dar respuesta
        fs.unlink(req.file.path, (error) => {
            return res.status(400).json({
                status: "error",
                mensaje: "Imagen inválida"
            });
        });
    } else {
        // Si todo va bien, devolver respuesta exitosa
        return res.status(200).json({
            status: "success",
            file: req.file
        });
    }
}

//EXPORTACIONES PARA EL ARCHIVO articulo De la carpeta de RUTAS.
module.exports = {
    prueba,
    curso,
    crear,
    conseguirArticulos,
    uno,
    borrar,
    editar,
    subir
}