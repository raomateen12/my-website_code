require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sendClientAutoResponse, sendAdminNotification, initializeEmailService } = require('./services/emailService');
const { logInfo, logError } = require('./utils/logger');
const { initializeGemini, generateResponse } = require('./services/geminiService');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize services
try {
    initializeEmailService();
    initializeGemini();
    logInfo('All services initialized successfully');
} catch (error) {
    logError('Failed to initialize services:', error);
    process.exit(1);
}

// Initialize email service
initializeEmailService();

// Enhanced CORS configuration
const corsOptions = {
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        
        const allowedOrigins = [
            // Development URLs
            'http://localhost:3000',
            'http://localhost:8080',
            'http://localhost:5173',
            'http://127.0.0.1:8080',
            'http://127.0.0.1:5173',
            // Production URLs
            'https://dev-mateen-rmas.vercel.app',
            'https://mateen-backend.onrender.com',
            // Add Vercel deployment URLs (wildcard)
            /^https:\/\/.*\.vercel\.app$/,
            /^https:\/\/dev-mateen-rmas.*\.vercel\.app$/,
            // Add Netlify deployment URLs
            /^https:\/\/.*\.netlify\.app$/,
            // Add custom domain if you have one
            'https://dev.mateen.com',  // Replace with your actual domain
            'https://www.dev.mateen.com'
        ];
        
        // Check if origin matches allowed domains or patterns
        const isAllowed = allowedOrigins.some(allowedOrigin => {
            if (typeof allowedOrigin === 'string') {
                return allowedOrigin === origin;
            } else if (allowedOrigin instanceof RegExp) {
                return allowedOrigin.test(origin);
            }
            return false;
        });
        
        if (isAllowed || !origin) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
    logInfo(`${req.method} ${req.path}`);
    next();
});

// Error handling middleware
app.use((err, req, res, next) => {
    logError(`Error: ${err.message}`, { stack: err.stack });
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'Server is running' });
});

// Chat endpoint with Gemini AI
app.post('/api/chat', async (req, res) => {
    const startTime = Date.now();
    const { message, sessionId = 'default' } = req.body;
    
    if (!message || typeof message !== 'string' || message.trim() === '') {
        logError('Invalid message received:', message);
        return res.status(400).json({
            success: false,
            message: 'A valid message is required.'
        });
    }

    try {
        logInfo(`Processing chat request (Session: ${sessionId}): ${message.substring(0, 50)}...`);
        
        const response = await generateResponse(message, sessionId);
        
        const responseTime = Date.now() - startTime;
        logInfo(`Chat response generated in ${responseTime}ms`);
        
        res.status(200).json({
            success: true,
            response: response
        });
    } catch (error) {
        const errorMessage = error.message || 'Unknown error occurred';
        logError('Error in chat endpoint:', {
            error: errorMessage,
            stack: error.stack,
            message: message.substring(0, 100),
            sessionId
        });
        
        // More specific error messages based on error type
        let userFriendlyMessage = 'I apologize, but I\'m having trouble responding right now.';
        if (error.message.includes('API key')) {
            userFriendlyMessage = 'Server configuration error. Please contact support.';
        } else if (error.message.includes('quota')) {
            userFriendlyMessage = 'I\'m currently experiencing high traffic. Please try again later.';
        }
        
        res.status(500).json({
            success: false,
            message: userFriendlyMessage,
            error: process.env.NODE_ENV === 'development' ? errorMessage : undefined
        });
    }
});

// Contact form submission endpoint
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and message are required fields.'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email address.'
            });
        }

        // Send email to client
        await sendClientAutoResponse(email, { 
            name,
            subject: subject || 'Thank you for contacting us',
            message: 'We have received your message and will get back to you soon.'
        });
        
        // Send notification to admin
        await sendAdminNotification(process.env.ADMIN_EMAIL || email, {
            name,
            email,
            subject: `New Contact Form Submission: ${subject || 'No Subject'}`,
            message: `You have received a new message from ${name} (${email}):\n\n${message}`
        });

        res.status(200).json({
            success: true,
            message: 'Thank you for your message! We will get back to you soon.'
        });
    } catch (error) {
        console.error('Error processing contact form:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your request. Please try again later.'
        });
    }
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
    const address = server.address();
    const host = address.address === '::' ? 'localhost' : address.address;
    const port = address.port;
    
    console.log(`Server is running on http://${host}:${port}`);
    logInfo(`Server is running on http://${host}:${port}`);
    
    // Log all available network interfaces
    const os = require('os');
    const ifaces = os.networkInterfaces();
    
    console.log('\nAvailable on your network:');
    Object.keys(ifaces).forEach(ifname => {
        ifaces[ifname].forEach(iface => {
            if ('IPv4' === iface.family && !iface.internal) {
                console.log(`- http://${iface.address}:${port}`);
            }
        });
    });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    logError('Unhandled Rejection at:', { promise, reason });
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    logError('Uncaught Exception:', error);
    console.error('Uncaught Exception:', error);
    process.exit(1);
});
