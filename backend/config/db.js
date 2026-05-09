const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'finanzas_db'
});

connection.connect((err) => {
    if(err){
        console.log('Error de conexión:', err);
    } else {
        console.log('MySQL conectado');
    }
});

module.exports = connection;