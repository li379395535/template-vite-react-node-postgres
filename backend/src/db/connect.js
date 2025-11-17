import { Pool } from 'pg';
import 'dotenv/config';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    // 配置连接池参数
    max: 100, // 最大连接数
    idleTimeoutMillis: 30000, // 连接空闲超时时间
    connectionTimeoutMillis: 5000, // 连接超时时间
    waitForConnections: true, // 等待可用连接
    queueLimit: 50, // 连接请求队列大小
});

export async function testConnection() {
    try {
        console.log('Attempting to connect with DATABASE_URL:', process.env.DATABASE_URL);
        const client = await pool.connect();
        await client.query('SELECT NOW()');
        client.release();
        console.log('Database connection successful');
        return { success: true, message: 'Database connection successful' };
    } catch (error) {
        console.error('Database connection error:', error);
        return { success: false, message: `Database connection failed: ${error.message}` };
    }
}

export async function createTables() {
    try {
        const client = await pool.connect();
        // 创建tasks表
        await client.query(`
            CREATE TABLE IF NOT EXISTS tasks (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        client.release();
        console.log('Tables created successfully');
        return { success: true, message: 'Tables created successfully' };
    } catch (error) {
        console.error('Table creation error:', error);
        return { success: false, message: `Table creation failed: ${error.message}` };
    }
}

export default pool;