import express from 'express';
import cors from 'cors';
import feedRoutes from './routes/feedRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Realtime Coaching Feed API is running',
    });
});

app.use('/feed', feedRoutes);

export default app;