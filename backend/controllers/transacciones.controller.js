const db = require('../config/db');

const crearTransaccion = (req, res) => {

    const {
        fecha,
        monto,
        tipo,
        descripcion,
        idCategoria
    } = req.body;

    const idUsuario = req.usuario.idUsuario;

    const sql = `
        INSERT INTO Transaccion
        (
            fecha,
            monto,
            tipo,
            descripcion,
            idUsuario,
            idCategoria
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            fecha,
            monto,
            tipo,
            descripcion,
            idUsuario,
            idCategoria
        ],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.status(201).json({
                mensaje: 'Transacción creada'
            });

        }
    );

};

const obtenerTransacciones = (req, res) => {

    const idUsuario = req.usuario.idUsuario;

    const sql = `
        SELECT
            t.idTransaccion,
            t.fecha,
            t.monto,
            t.tipo,
            t.descripcion,
            c.nombre AS categoria
        FROM Transaccion t
        INNER JOIN Categoria c
        ON t.idCategoria = c.idCategoria
        WHERE t.idUsuario = ?
        ORDER BY t.fecha DESC
    `;

    db.query(sql, [idUsuario], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

};

const resumenFinanciero = (req, res) => {

    const idUsuario = req.usuario.idUsuario;

    const sqlIngresos = `
        SELECT SUM(monto) AS total
        FROM Transaccion
        WHERE idUsuario = ?
        AND tipo = 'ingreso'
    `;

    const sqlGastos = `
        SELECT SUM(monto) AS total
        FROM Transaccion
        WHERE idUsuario = ?
        AND tipo = 'gasto'
    `;

    db.query(sqlIngresos, [idUsuario], (err, ingresosResult) => {

        if(err){
            return res.status(500).json(err);
        }

        db.query(sqlGastos, [idUsuario], (err, gastosResult) => {

            if(err){
                return res.status(500).json(err);
            }

            const totalIngresos =
                ingresosResult[0].total || 0;

            const totalGastos =
                gastosResult[0].total || 0;

            const balance =
                totalIngresos - totalGastos;

            res.json({
                totalIngresos,
                totalGastos,
                balance
            });

        });

    });

};


const obtenerGastosPorCategoria = (req, res) => {

    const idUsuario = req.usuario.idUsuario;

    const sql = `
        SELECT
            c.nombre AS categoria,
            SUM(t.monto) AS total
        FROM Transaccion t
        INNER JOIN Categoria c
        ON t.idCategoria = c.idCategoria
        WHERE t.idUsuario = ?
        AND t.tipo = 'gasto'
        GROUP BY c.nombre
        ORDER BY total DESC
    `;

    db.query(sql, [idUsuario], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

};

module.exports = {
    crearTransaccion,
    obtenerTransacciones,
    resumenFinanciero,
    obtenerGastosPorCategoria
};