const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Allow browser requests from the Vite frontend and parse JSON request bodies.
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

const AuthRoutes = require('./routes/AuthRoutes');
const classRoutes = require('./routes/ClassRoutes');
const ratingRoutes = require('./routes/RatingRoutes');
const adviceRoutes = require('./routes/AdviceRoutes');
const teacherRoutes = require('./routes/TeacherRoutes');

// Mount each feature's routes under its API URL prefix.
app.use('/api/auth', AuthRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/advice', adviceRoutes);
app.use('/api/teacher', teacherRoutes);

app.get('/', (req, res) => {
    res.send('VibeCheck API is running');
});

// Use PORT when provided by the environment; otherwise use the local API port.
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});