import express from 'express';
import { testConnection } from '../db/connect.js';
import pool from '../db/connect.js';

const router = express.Router();

router.get('/health', async (req, res) => {
    const result = await testConnection();
    res.status(result.success ? 200 : 500).json(result);
});

router.post('/tasks', async (req, res) => {
    try {
        const { title, description } = req.body;
        const result = await pool.query(
            'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
            [title, description]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;