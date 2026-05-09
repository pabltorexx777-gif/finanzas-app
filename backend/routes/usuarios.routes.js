const express = require('express');

const router = express.Router();

const {
    registrarUsuario,
    loginUsuario
} = require('../controllers/usuarios.controller');

const verificarToken = require('../middleware/auth');

router.post('/register', registrarUsuario);

router.post('/login', loginUsuario);

router.get('/perfil', verificarToken, (req, res) => {

    res.json({
        mensaje: 'Ruta protegida',
        usuario: req.usuario
    });

});

module.exports = router;