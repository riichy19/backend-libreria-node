//CONSTANTE PARA LA CONEXION A LA BASE DE DATOS MONGO DB
const{conexion} = require("./basedatos/conexion");
const express =require("express");//CONSTANTE EXPRESS
const cors = require("cors"); // <------ Necesario

//Inicializar la app para arrancar se muestra en la terminal
console.log("App de node arrancada");
//conectar a la base de datos
conexion();


//Creacion del Servidor NodeJs
const app = express();
const puerto = 3900; //Puerto escuchando Para nuestro servirdor

//Configurar cors
app.use(cors());

//Convertir Body a objeto js
app.use(express.json());//esto es para recibir datos con content-type app/json
// paso diferentes datos y pasarlo a un objeto JavaScript
app.use(express.urlencoded({extended:true}));


//RUTAS DE PRUEBAS HARDCODEADAS 
const rutas_articulo = require("./rutas/articulo");

//cargo las rutas
app.use("/api",rutas_articulo);


//Crear rutas 
app.get("/probando", (rew, res) => {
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
    }
    ]);
})

//Crear rutas
app.get("/", (rew, res) => {
    return res.status(200).send(
        "<h1>Empezando a crear un api rest con node</h1>"
    );
})


//crear servidor y escuchar peticiones http
app.listen(puerto, () => {
    console.log("servidor corriendo en el puerto " + puerto);
});




