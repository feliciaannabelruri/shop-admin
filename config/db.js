const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  port: 3306,           
  user: 'root',
  password: '',            
  database: 'toko_furniture',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000 
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error(' Koneksi database GAGAL!');
    console.error('Error:', err.message);
    console.error('\n Cek:');
    console.error('1. Apakah MySQL di XAMPP sudah running?');
    console.error('2. Apakah database "toko_furniture" sudah dibuat?');
    console.error('3. Apakah username/password sudah benar?');
    process.exit(1);
  }
  if (connection) {
    console.log('Koneksi database BERHASIL!');
    connection.release();
  }
});

const promisePool = pool.promise();

module.exports = promisePool;