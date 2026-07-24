function isAuthenticated(req, res, next) {
    if (!req.session.userId)
        return res.redirect('/api/auth/login');
    
    next();
}

// probably gotta rewrite this, just took it from the documentation idk how it really work tbh

export default isAuthenticated;