import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/api.js';
import { createTables } from './db/connect.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', apiRoutes);

const PORT = process.env.PORT || 5000;

// 启动服务器并创建表
async function startServer() {
    try {
        // 创建表
        await createTables();
        
        // 启动服务器
        app.listen(PORT, () => {
            console.log(`Backend server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server start error:', error);
        process.exit(1);
    }
}

startServer();

export { app };