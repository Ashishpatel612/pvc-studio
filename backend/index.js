const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Mount Routes
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const designRoutes = require('./src/routes/designRoutes');
const enquiryRoutes = require('./src/routes/enquiryRoutes');
const uploadRoutes = require('./src/routes/uploadRoutes');
const homeImageRoutes = require('./src/routes/homeImageRoutes');
const feedbackRoutes = require('./src/routes/feedbackRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/designs', designRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/home-images', homeImageRoutes);
app.use('/api/feedbacks', feedbackRoutes);

// Root route
app.get('/', (req, res) => {
    res.send('PVC Interior Studio API is running...');
});

// Error handling middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => console.log(`Server started on port ${PORT}`));
