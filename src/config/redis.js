import { createClient } from 'redis';

export const redisClient = createClient({
    url: process.env.REDIS_URL,
});

redisClient.on('error', (err) => {
    console.error('Redis error:', err.message);
});

export const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log('Redis connected');
    } catch (error) {
        console.error('Redis connection error:', error.message);
        process.exit(1);
    }
};