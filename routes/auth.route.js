import { Router } from "express";
import { registerUser, loginUser, logoutUser} from "../controllers/auth.controller.js";
import isAuthenticated from "../middleware/requireAuth.js";

const router = Router();

router.route('/register')
    .get((req, res) => {
        res.render('./auth/register.view.ejs');
    })
    .post(registerUser);

router.route('/login')
    .get((req, res) => {
        res.render('./auth/login.view.ejs');
    })
    .post(loginUser);

router.route('/logout')
    .get((req, res) => {
        res.redirect('/');
    })
    .post(isAuthenticated, logoutUser);


export default router;