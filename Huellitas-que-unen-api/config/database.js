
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

// Crear conexión para promesas
const promiseConnection = connection.promise();

// Permitir consultas con callbacks y con promesas
const db = {
    query: (sql, valores, callback) => {

        // Consultas con callback: db.query(sql, callback)
        if (typeof valores === 'function') {
            callback = valores;
            valores = undefined;
        }

        // Consultas con callback
        if (typeof callback === 'function') {
            if (valores === undefined) {
                return connection.query(sql, callback);
            }

            return connection.query(sql, valores, callback);
        }

        // Consultas con promesas
        if (valores === undefined) {
            return promiseConnection.query(sql);
        }

        return promiseConnection.query(sql, valores);
    }
};

module.exports = db;
