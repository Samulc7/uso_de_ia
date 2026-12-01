const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'usos_ia',
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;
