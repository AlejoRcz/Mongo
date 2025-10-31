// Modelo (esqueleto, estructura) de lo que se almacenará en al BD
// Usuario: correo, nombre, cedula, celular

const mongoose = require("mongoose");
const Shema = mongoose.Schema;

//creación esquema 
const schemaUsuario = new mongoose.Schema({
    correo : {
        type: String,
        required: true,
        unique: true
    },
    nombre : {
        type: String,
        required: true,
        unique: false
    },
    cedula : {
        type: String,
        required: true,
        unique: true
    },
    celular : {
        type: Number,
        required: true,
    },
    contrasena : {
        type: String,
        required: true,
        unique: false
    }
});

const Usuario = mongoose.model("Usuario", schemaUsuario);
module.exports = Usuario;