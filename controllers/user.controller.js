import { User } from "../models/user.model.js";
import isAuthenticated from "../middleware/requireAuth.js";
import { logoutUser } from "./auth.controller.js";

const showProfile = async (req, res) => {
    try {

        const profile = await User.findById(req.session.userId)
        if (!profile)
            return res.status(400).json({ message: "user does not exist" });

        res.render('./user/profile.view.ejs', {
            profile: {
                username: profile.username,
                email: profile.email
            }
        });

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on showProfile:', err: err.message });
    }
}

const deleteProfile = async (req, res) => {
    try {

        const profile = await User.findByIdAndDelete(req.session.userId)
        if (!profile)
            return res.status(400).json({ message: "user does not exist" });

        // destroy the session too, figure out later 

        res.redirect('/');

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on deleteProfile:', err: err.message });
    }
}

const updateProfile = async (req, res) => {
    try {

        const profile = await User.findByIdAndUpdate(
            req.session.userId,
            {
                username: profile.username,
                email: profile.email
            },
            { new: true }
        );
        if (!profile)
            return res.status(400).json({ message: "user does not exist" });

        res.render('./user/profile.view.ejs', {
            profile
        })

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on updateProfile:', err: err.message });
    }
}

const listAllProfiles = async (req, res) => {
    try {

        const profiles = await User.find({});

        res.status(200).json({
            profiles: {
                username: profiles.username
            }
        });

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on listAllProfiles:', err: err.message });
    }
}

export {
    showProfile,
    deleteProfile,
    updateProfile,
    listAllProfiles
};