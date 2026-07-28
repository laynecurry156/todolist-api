import { Router } from "express";
import { showProfile, deleteProfile, updateProfile, listAllProfiles } from "../controllers/user.controller.js";
import isAuthenticated from "../middleware/requireAuth.js";

const router = Router();

router.route('/me')
    .get(isAuthenticated, showProfile)
    .delete(isAuthenticated, deleteProfile)
    .patch(isAuthenticated, updateProfile);

router.route('/me/settings')
    .get(isAuthenticated, (req, res) => {
        res.render('./user/settings.view.ejs');
    })
    .delete(isAuthenticated, deleteProfile);
    

router.route('/me/settings/edit')
    .post(isAuthenticated, updateProfile)
    .get(isAuthenticated, (req, res) => {
        res.render('./user/settings.view.ejs');
    });


router.route('/')
    .get(listAllProfiles);

export default router;