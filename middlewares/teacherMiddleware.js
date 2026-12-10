function teacherMiddleware(req, res, next) {
    if (!req.user || req.user.role !== 'teacher') {
        return res.status(403).json({
            error: 'Teacher access required'
        });
    }

    next();
}

module.exports = teacherMiddleware;
