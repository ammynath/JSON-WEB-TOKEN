
import mongoose from "mongoose"
import "dotenv/config"
// import dotenv from "dotenv"
// dotenv.config()

export const connectedDB = async (): Promise<void> => {
    const MONGODB_URL = process.env.MONGODB_URL

    if (!MONGODB_URL) {
        console.error("Missing MONGODB_URL in .env")
        throw new Error("Missing MONGODB_URL")
    }

    try {
        await mongoose.connect(MONGODB_URL)
        console.log("Connected to DB")
    }
    catch (err: unknown) {
        console.error("An error occurred", err)
        throw err
    }
}

export default connectedDB
