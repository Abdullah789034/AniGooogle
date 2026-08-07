import mongoose from 'mongoose';


const mongoURI = 'mongodb://127.0.0.1:27017/AniGoogleDB';
export async function connectDB() {
    try {
        await mongoose.connect(mongoURI);
        console.log('MongoDB connected successfully via Mongoose to db:', mongoURI);
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1); 
    }
}

