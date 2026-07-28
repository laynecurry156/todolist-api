import express from "express";
import path from "path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import session from "express-session";
import methodOverride from "method-override";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// set up session
app.use(
    session({
        secret: `${process.env.SECRETKEY}`,
        resave: false,
        saveUninitialized: true,
    })
);

// middleware 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// import routes 
import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import todoRouter from "./routes/todos.route.js";

// routes declararion
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/todo', todoRouter);

app.get('/', (req, res) => {
    res.render('home.view.ejs');
})

export default app;