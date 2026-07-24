import { User } from "../models/user.model.js";
import isAuthenticated from "../middleware/requireAuth.js";

const showProfile = async (req, res) => {
    try {



    } catch (err) {
        return res.status(500).send({ message: 'internal server error on showProfile:', err: err.message });
    }
}

const deleteProfile = async (req, res) => {
    try {



    } catch (err) {
        return res.status(500).send({ message: 'internal server error on deleteProfile:', err: err.message });
    }
}

const updateProfile = async (req, res) => {
    try {



    } catch (err) {
        return res.status(500).send({ message: 'internal server error on updateProfile:', err: err.message });
    }
}

const listAllProfiles = async (req, res) => {
    try {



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