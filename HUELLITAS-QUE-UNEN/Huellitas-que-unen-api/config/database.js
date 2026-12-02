
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'huellitas_que_unen_vf_prueba'
});

// Conectar con MySQL
connection.connect((error) => {
    if (error) {
        console.log('Error al conectar con MySQL:', error);
        return;
    }

    console.log('Conexión exitosa con la base de datos Huellitas que Unen');
});

// Habilitar consultas con async/await
const db = connection.promise();

module.exports = db;
