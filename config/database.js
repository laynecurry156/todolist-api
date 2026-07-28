import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config({
    path: './.env'
});

const connectDB = async () => {
    try {

        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log(`successfully connected to database!
            ${connectionInstance.connection.host}`);


    } catch (err) {
        console.err(`error connecting to database: ${err}`);
    }
}

export default connectDB;