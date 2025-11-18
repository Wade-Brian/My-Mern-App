const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple test route - NO MongoDB required for testing
app.get('/api/test', (req, res) => {
    res.json({
        message: 'Backend is working perfectly!',
        timestamp: new Date().toISOString(),
        status: 'SUCCESS'
    });
});

// Health check route
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        server: 'Running',
        environment: process.env.NODE_ENV || 'development'
    });
});

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Handle client routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log('Server is running successfully!');
    console.log(`Local: http://localhost:${PORT}`);
    console.log(`Test URL: http://localhost:${PORT}/api/test`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
});