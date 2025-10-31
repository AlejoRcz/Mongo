const express = require("express");
const router = express.Router();
const Producto = require("../models/producto.model");

// Rutas

// POST: Crear - enviar datos al servidor
router.post("/", async (req, res) => {
    const { codigo, nombre, precio, marca, cantidadDisponible, enInventario } = req.body;

    if (!codigo || !nombre || !precio || !marca || cantidadDisponible == null || enInventario == null) {
        return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
    }

    try {
        const nuevoProducto = new Producto({ codigo, nombre, precio, marca, cantidadDisponible, enInventario });
        await nuevoProducto.save();
        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(400).json({ mensajeError: error.message });
    }
});

// GET: Obtener todos los productos
router.get("/", async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(400).json({ mensajeError: error.message });
    }
});

module.exports = router;