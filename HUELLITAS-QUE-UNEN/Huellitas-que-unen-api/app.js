const express = require('express');
const cors = require('cors');
const rutas = require('./routes/index.routes');

const app = express();

// Configuración
app.use(cors());
app.use(express.json());
app.use('/api', rutas);
// Ruta principal
app.get('/', (req, res) => {
    res.send('¡Bienvenido a la API de Huellitas que Unen!');
});

module.exports = app;