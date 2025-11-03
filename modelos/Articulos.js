//Mandamos a llamar a nuestra clase conexion de mongodb
const { Schema, model} = require ("mongoose");
//vamos a la carpeta modelos y llamamos al archivo Articulos.js
const Articulo = require("../modelos/Articulos");

//Esquema de los articulos, donde asignamos los atributos
const ArticuloSchema = Schema({

    titulo: {
        type: String,
        require: true
    },
    contenido: {
        type: String,
        require:true
    },
    fecha:{
        type:Date,
        default: Date.now //Aqui generamos la fecha en la que fue generada automaticamente
    },
    imagen:{
        type:String,
        default:"default.png" //En caso de no haber una imagene se genera una automaticamente.
    }
})

module.exports = model("Articulo", ArticuloSchema, "articulos");
//Esquema de los articulos de modelos y selecion de la tabla articulos de nuestra base de datos

