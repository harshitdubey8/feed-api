import Feed from '../models/Feed.js';
import { redisClient } from '../config/redis.js';
import { getIO } from '../socket/socket.js';

const FEED_CACHE_KEY = 'feeds:all';

export const getFeeds = async (req, res) => {
    try {
        const cachedFeeds = await redisClient.get(FEED_CACHE_KEY);

        if (cachedFeeds) {
            return res.json({
                success: true,
                source: 'cache',
                data: JSON.parse(cachedFeeds),
            });
        }

        const feeds = await Feed.find().sort({ createdAt: -1 });

        await redisClient.setEx(
            FEED_CACHE_KEY,
            3600,
            JSON.stringify(feeds)
        );

        return res.json({
            success: true,
            source: 'database',
            data: feeds,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const createFeed = async (req, res) => {
    try {
        const { title, message } = req.body;

        if (!title || !message) {
            return res.status(400).json({
                success: false,
                message: 'title and message are required',
            });
        }

        const newFeed = await Feed.create({
            title,
            message,
        });

        await redisClient.del(FEED_CACHE_KEY);

        getIO().emit('new-feed', newFeed);

        return res.status(201).json({
            success: true,
            data: newFeed,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};