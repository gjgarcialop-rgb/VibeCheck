const crypto = require('crypto');
const SessionModel = require('../models/SessionModel');

async function authMiddleware(req, res, next) {
    const authorization = req.get('authorization');
    const token = authorization && authorization.startsWith('Bearer ')
        ? authorization.slice('Bearer '.length)
        : '';

    if (!token) {
        return res.status(401).json({
            error: 'Authentication required'
        });
    }

    try {
        const tokenHash = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');
        const user = await SessionModel.getSession(tokenHash);

        if (!user) {
            return res.status(401).json({
                error: 'Invalid or expired session'
            });
        }

        req.tokenHash = tokenHash;
        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({
            error: 'Authentication failed'
        });
    }
}

module.exports = authMiddleware;

function teacherMiddleware(req, res, next) {
    if (!req.user || req.user.role !== 'teacher') {
        return res.status(403).json({
            error: 'Teacher access required'
        });
    }

    next();
}

module.exports = teacherMiddleware;