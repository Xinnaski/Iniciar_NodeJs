console.log('Hola Mundo x 3') //solo prueba SE PUEDE ELIMINAR
console.log('Hola Mundo x 4') //solo prueba SE PUEDE ELIMINAR

import express from "express";
import userRoutes from "./routes/users.routes.js";
import {PORTs} from "./config.js";

const app = express()

//app.use(morgan("dev")); -- AUN NO SE Q ES

// middlewares -- AUN NO TENGO NI PUTA IDEA Q SON ESTAS 2 LINEAS SIG
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(userRoutes); // ir al navegador http://localhost:4000/users

//ESTAS 2 lineas son las mismas q las sgt 2  pero el valor se pasa por partametro
//app.listen(4000)
//console.log('Server in puerto :' , 4000)

app.listen(PORTs)
console.log('Server in puerto :' , PORTs)