const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registrarUsuario = async (req, res) => {

    try {

        const { nombre, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO Usuario(nombre, email, password)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [nombre, email, hashedPassword],
            (err, result) => {

                if(err){
                    return res.status(500).json(err);
                }

                res.status(201).json({
                    mensaje: 'Usuario registrado'
                });

            }
        );

    } catch(error){
        res.status(500).json(error);
    }

};

const loginUsuario = (req, res) => {

    const { email, password } = req.body;

    const sql = `
        SELECT * FROM Usuario
        WHERE email = ?
    `;

    db.query(sql, [email], async (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        if(result.length === 0){
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        const usuario = result[0];

        const passwordValida = await bcrypt.compare(
            password,
            usuario.password
        );

        if(!passwordValida){
            return res.status(401).json({
                mensaje: 'Contraseña incorrecta'
            });
        }

        const token = jwt.sign(
            {
                idUsuario: usuario.idUsuario,
                email: usuario.email
            },
            'secreto_finanzas',
            {
                expiresIn: '1h'
            }
        );

        res.json({
            mensaje: 'Login exitoso',
            token
        });

    });

};

module.exports = {
    registrarUsuario,
    loginUsuario
};