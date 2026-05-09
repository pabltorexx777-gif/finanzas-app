const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {

    const authHeader = req.headers['authorization'];

    if(!authHeader){
        return res.status(401).json({
            mensaje: 'Token requerido'
        });
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, 'secreto_finanzas', (err, usuario) => {

        if(err){
            return res.status(403).json({
                mensaje: 'Token inválido'
            });
        }

        req.usuario = usuario;

        next();

    });

};

module.exports = verificarToken;