const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
        origin: 'http://localhost:5173'
}));

app.use(express.json());

const AuthRoutes = require('./routes/AuthRoutes');
const ClassRoutes = require('./routes/ClassRoutes');
const RatingRoutes = require('./routes/RatingRoutes');
const AdviceRoutes = require('./routes/AdviceRoutes');

app.use('/api/auth', AuthRoutes);
app.use('/api/classes', ClassRoutes);
app.use('/api/ratings', RatingRoutes);
app.use('/api/advices', AdviceRoutes);

app.get('/', (req, res) => {
    res.send('VibeCheck API is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});