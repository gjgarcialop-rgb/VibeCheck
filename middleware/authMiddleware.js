
const crypto = require('crypto');
const SessionModel = require('../models/SessionModel');

async function authMiddleware(req, res, next) {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith('Bearer ')) {
            return res.status(401).json({
                error: 'Please log in first'
            });
        }

        const token = authorization.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                error: 'Invalid session'
            });
        }

        const tokenHash = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const user = await SessionModel.getSession(tokenHash);

        if (!user) {
            return res.status(401).json({
                error: 'Session expired or invalid'
            });
        }

        req.user = user;
        req.tokenHash = tokenHash;

        next();
    } catch (error) {
        res.status(500).json({
            error: 'Authentication failed'
        });
    }
}

module.exports = authMiddleware;
