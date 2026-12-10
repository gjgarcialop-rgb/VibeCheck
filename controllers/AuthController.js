// Handle user authentication: registration, login, and logout.
const UserModel = require('../models/UserModel');
const SessionModel = require('../models/SessionModel');
const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);

// Store a salted password hash instead of the original password.
// This ensures that even if the database is compromised, the actual passwords remain secure.
async function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');

    const hashedPassword = await scrypt(password, salt, 64);

    return `${salt}:${hashedPassword.toString('hex')}`;
}

// Verify a user's password against the stored salted hash.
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
        const { username, email, password, role } = req.body;

        // New accounts are students by default unless a role was selected.
        const accountRole = role || 'student';

        if (!['student', 'teacher'].includes(accountRole)) {
            return res.status(400).json({
                error: 'Invalid account role'
            });
        }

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
            passwordHash,
            accountRole
        );

        res.status(201).json(user);
    } catch (error) {
        console.error('Registration error:', error);

        res.status(500).json({
            error: 'Registration failed'
        });
    }
}
// Handle user login and session creation.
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

        // Creates a session token. This ensures that even if the database is compromised, 
        // the actual token remains secure.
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
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login error:', error);

        res.status(500).json({
            error: 'Login failed'
        });
    }
}

// Handle user logout and session deletion.
async function logout(req, res) {
    try {
        await SessionModel.deleteSession(req.tokenHash);

        res.status(200).json({
            message: 'Logout successful'
        });
    } catch (error) {
        console.error('Logout error:', error);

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
