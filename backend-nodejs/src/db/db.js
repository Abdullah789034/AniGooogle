import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();


const mongoURI = process.env.VITE_MONGO_URI || "mongodb://127.0.0.1:27017/AniGoogleDB";
export async function connectDB() {
    try {
        await mongoose.connect(mongoURI);
        console.log('MongoDB connected successfully via Mongoose to db:', mongoURI);
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1); 
    }
}

