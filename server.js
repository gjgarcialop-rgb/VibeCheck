const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
        origin: 'http://localhost:5173'
}));

app.use(express.json());

const AuthRoutes = require('./routes/AuthRoutes');
const classRoutes = require('./routes/ClassRoutes');
const ratingRoutes = require('./routes/RatingRoutes');
const adviceRoutes = require('./routes/AdviceRoutes');
const teacherRoutes = require('./routes/TeacherRoutes');

app.use('/api/auth', AuthRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/advice', adviceRoutes);
app.use('/api/teacher', teacherRoutes);

app.get('/', (req, res) => {
    res.send('VibeCheck API is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});