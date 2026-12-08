import mongoose from "mongoose";
import config from "./config.js";

export const connectToDB = async () => {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log('mongodb connected');
        
    } catch (error) {
        console.log("db connection error");
    }
} 