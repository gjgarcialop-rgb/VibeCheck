const crypto = require('crypto');
const UserModel = require('../models/UserModel');
const SessionModel = require('../models/SessionModel');
const { hashPassword, verifyPassword } = require('../utils/password');

async function register(req, res) {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                error: 'Username, email, and password are required'
            });
        }
    } catch (error) {
        res.status(500).json({
            error: 'Registration failed'
        });
    }
}
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);

async function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');

    const hashedPassword = await scrypt(password, salt, 64);

    return `${salt}:${hashedPassword.toString('hex')}`;
}

async function verifyPassword(password, storedPassword) {
    const [salt, savedHash] = storedPassword.split(':');

    if (!salt || !savedHash) {
        return false;
    }

    const hashedPassword = await scrypt(password, salt, 64);
    const savedHashBuffer = Buffer.from(savedHash, 'hex');

    return (
        savedHashBuffer.length === hashedPassword.length &&
        crypto.timingSafeEqual(savedHashBuffer, hashedPassword)
    );
}

async function register(req, res) {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                error: 'All fields are required'
            });
        }

        const existingUser = await UserModel.getUserByEmail(
            email.trim().toLowerCase()
        );

        if (existingUser) {
            return res.status(409).json({
                error: 'Email already exists'
            });
        }

        const passwordHash = await hashPassword(password);

        const user = await UserModel.createUser(
            username.trim(),
            email.trim().toLowerCase(),
            passwordHash
        );

        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({
            error: 'Registration failed'
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required'
            });
        }

        const user = await UserModel.getUserByEmail(
            email.trim().toLowerCase()
        );

        if (!user) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        const passwordIsValid = await verifyPassword(
            password,
            user.password_hash
        );

        if (!passwordIsValid) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        const token = crypto.randomBytes(32).toString('hex');

        const tokenHash = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        const expiresAt = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        );

        await SessionModel.createSession(
            user.id,
            tokenHash,
            expiresAt
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Login failed'
        });
    }
}

async function logout(req, res) {
    try {
        await SessionModel.deleteSession(req.tokenHash);

        res.status(200).json({
            message: 'Logout successful'
        });
    } catch (error) {
        res.status(500).json({
            error: 'Logout failed'
        });
    }
}

module.exports = {
    register,
    login,
    logout
};
