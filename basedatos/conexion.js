
//constante de mongoose donde hace la conexion a mongo
const mongoose = require("mongoose");

const conexion = async () => {
    try {
        //nuestro mongodb mongo://127.0.0.1:2717/base de datos
        await mongoose.connect("mongodb://127.0.0.1:27017/mi_blog", {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log("Conectado correctamente a la base de datos mi blog");

    } catch (error) {
        console.log(error);
        throw new Error("No se pudo conectar a la base de datos");
    }
}

module.exports = {
    conexion
}

