
require('dotenv').config();

console.log(
    'JWT_SECRET cargado:',
    Boolean(process.env.JWT_SECRET)
);

console.log('Base de datos configurada:', process.env.DB_NAME);

const db = require('./config/database');
const app = require('./app');

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
