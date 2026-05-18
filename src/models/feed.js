import mongoose from 'mongoose';

const feedSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        message: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Feed = mongoose.model('Feed', feedSchema);

export default Feed;