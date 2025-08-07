import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host     : 'localhost' ,
    user     : 'usuario_clinica',
    password : 'senhaclinica',
    database : 'clinica_pediatra'
});

export default pool;