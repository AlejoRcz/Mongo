// Producto: Código (string), nombre (string), precio (number), marca (string), cantidadDisponible (number), enInventario (boolean)

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Creación esquema
const schemaProducto = new mongoose.Schema({
    codigo: {
        type: String,
        required: true,
        unique: true
    },
    nombre: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    },
    marca: {
        type: String,
        required: true
    },
    cantidadDisponible: {
        type: Number,
        required: true
    },
    enInventario: {
        type: Boolean,
        required: true
    }
});

const Producto = mongoose.model("Producto", schemaProducto);
module.exports = Producto;