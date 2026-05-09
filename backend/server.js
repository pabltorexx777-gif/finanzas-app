const express = require('express');
const cors = require('cors');

require('./config/db');

const usuariosRoutes = require('./routes/usuarios.routes');

const transaccionesRoutes = require('./routes/transacciones.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/usuarios', usuariosRoutes);

app.use('/api/transacciones', transaccionesRoutes);

app.get('/', (req, res) => {
    res.send('API Finanzas funcionando');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});