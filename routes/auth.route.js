import express from "express";
import { registerUser, loginUser, logoutUser} from "../controllers/auth.controller.js";
import isAuthenticated from "../middleware/requireAuth.js";

const router = Router();

router.route('/register')
    .get()
    .post(registerUser);

router.route('/login')
    .get()
    .post(loginUser);

router.route('/logout')
    .post(logoutUser);


export default router;