const express = require('express');

const router = express.Router();

const verificarToken = require('../middleware/auth');

const {
    crearTransaccion,
    obtenerTransacciones,
    resumenFinanciero,
    obtenerGastosPorCategoria
} = require('../controllers/transacciones.controller');

router.post(
    '/',
    verificarToken,
    crearTransaccion
);

router.get(
    '/',
    verificarToken,
    obtenerTransacciones
);

router.get(
    '/resumen',
    verificarToken,
    resumenFinanciero
);

router.get(
    '/categorias',
    verificarToken,
    obtenerGastosPorCategoria
);

module.exports = router;