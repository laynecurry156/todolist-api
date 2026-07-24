import express from "express";
import { showProfile, deleteProfile, updateProfile, listAllProfiles } from "../controllers/user.controller.js";
import isAuthenticated from "../middleware/requireAuth.js";

const router = Router();

router.route('/me')
    .get(showProfile)
    .delete(deleteProfile)
    .patch(updateProfile);

router.route('/')
    .get(listAllProfiles);

export default router;