import { User } from '../models/user.model.js';
import isAuthenticated from '../middleware/requireAuth.js';

const registerUser = async (req, res) => { 
    try {

        const {username, email, password } = req.body;

        // basic validation
        const checkUser = await User.findOne({ email: email.toLowerCase() });
        if (checkUser)
            return res.status(400).send({ message: "email already in use" });

        if (!username || !email || !password)
            return res.status(400).send({ message: "all fields required" });

        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password // hashes because .create() calls .save(), triggering the pre i attached to it)
        });

        res.redirect('/login'); 

    } catch (err) {
        return res.status(500).send({ message: "internal server error on registerUser:", err: err.message });
    }
}

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user)
            return res.status(400).send({ message: "email is not registered" });

        const ok = await user.comparePasswords(password);
        if (!ok)
            return res.status(400).send({ message: "password is incorrect" });

        req.session.userId = user._id;

        res.redirect('/'); // make this dashboard or profile page later

    } catch (err) {
        return res.status(500).send({ message: "internal server error on loginUser:", err: err.message });
    }
}

const logoutUser = (req, res) => {

    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send({ 
                message: "internal server error on logoutUser:", 
                err: err.message 
            });  
        }
        
        res.redirect('/');
    });
}

export {
    registerUser,
    loginUser,
    logoutUser
};