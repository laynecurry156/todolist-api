import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "../config/database.js";

dotenv.config({
    path: './.env'
});

const startServer = async () => {
    try {

        await connectDB();

        app.listen(process.env.PORT, () => {
            console.log(`server is running on port: ${process.env.PORT}`);
        });

    } catch (err) {

        console.error(`error starting server: ${err}`);
    }
}

startServer();


