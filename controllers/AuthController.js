const Usermodel = require('../models/UserModel');

async function register(req,res) {
    try{
        const { username, email, password } = req.body;

        if(!username || !email || !password) {
            return res.status(400).json({
                error: 'All fields are required'
            });
    }


const existingUser = await UserModel.getUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                error: 'Email already exists'
            });
        }

        const user = await UserModel.createUser(
            username,
            email,
            password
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

        const user = await UserModel.getUserByEmail(email);

        if (!user || user.password_hash !== password) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        res.status(200).json({
            message: 'Login successful',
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

function logout(req, res) {
    res.status(200).json({
        message: 'Logout successful'
    });
}

module.exports = {
    register,
    login,
    logout
};
