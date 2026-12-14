import mysql, { createPool } from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// funcion para verificar el estado de la conexion

export const testConnection = async ()=>{
    try{
        await pool.query('SELECT 1')
        const connection = await pool.getConnection();
        console.log('✅ Conexión exitosa a MySQL (stock_price_tracker)');
        connection.release();
    } catch (error){
        console.error('❌ Error conectando a MySQL:', error.message);
    }
}

export default pool;