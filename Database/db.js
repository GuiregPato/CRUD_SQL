const mysql = require('mysql2/promise')
 
 const pool =  mysql.createPool({
    host:'localhost',
    user: 'root',
    password: '',
    database:'meu_banco',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

 });
async function connectDB(){
    try{
      const conn = await pool.getConnection();
      console.log('Conectado ao MySQL com Pool')
      conn.release();
    }
 catch (err){
    if(err){
    console.error('Erro ao conectar ao MySQL:', err)
    process.exit(1)
    }
}
}

module.exports = { pool ,connectDB}