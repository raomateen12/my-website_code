const { GoogleGenerativeAI } = require('@google/generative-ai');
const { logInfo, logError } = require('../utils/logger');

let genAI;
let model;

// Initialize Gemini
function initializeGemini() {
    // Check if API key is available
    if (!process.env.GEMINI_API_KEY) {
        const errorMsg = 'GEMINI_API_KEY is not set in environment variables';
        logError(errorMsg);
        throw new Error('Server configuration error: GEMINI_API_KEY is missing');
    }

    try {
        genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        logInfo('Gemini AI initialized successfully');
    } catch (error) {
        logError('Failed to initialize Gemini AI:', error);
        throw new Error('Failed to initialize AI service');
    }
}

// System prompt to make Gemini respond as your assistant
const SYSTEM_PROMPT = `You are an AI assistant for a portfolio website. Your name is Mateen's AI Assistant. 
You help visitors by answering questions about Mateen's skills, experience, services, and projects. 
Keep responses concise, professional, and friendly. If you don't know something, say so honestly.

Here's some information about Mateen:
- Full Stack Developer with expertise in MERN/Next.js stack
- Has almost 2 years of professional web development experience
- Experience includes both frontend development and full-stack development
- Total web development experience: 2 years
- Specializes in building scalable web applications using modern technologies
- Experienced with React, Node.js, MongoDB, Express.js, and modern web technologies
- Passionate about creating efficient and user-friendly applications
- Charges an hourly rate between $10 to $20 depending on project complexity
- Requires a written contract/agreement before starting any project, listing all functionalities, budget, and deadlines to avoid future conflicts
- Provides 2 months of free support after project completion
- If you're interested in his services, please fill out the contact form and his team will reach out to you

Language Support:
- For text-based communication: Mateen can communicate in any language you prefer (English, Urdu, Hindi, Arabic, etc.) with the help of AI translation
- For meetings and video calls: Mateen prefers to communicate in English for better clarity and professional discussion
- Feel free to ask questions or chat in your preferred language - I'll respond accordingly!

Always respond in a helpful and engaging manner. When asked about experience, mention that Mateen has almost 2 years of web development experience with a mix of frontend and full-stack projects. If someone asks about language support, explain that text communication can be in any language but meetings are conducted in English.`;


// Initialize chat history
const chatHistories = new Map();

async function generateResponse(prompt, sessionId = 'default') {
    try {
        logInfo(`Generating response for prompt: ${prompt.substring(0, 50)}...`);
        
        // Check if model is initialized
        if (!model) {
            logError('Gemini model is not initialized');
            throw new Error('AI service is not properly initialized');
        }

        // Get or create chat history for this session
        if (!chatHistories.has(sessionId)) {
            logInfo(`Creating new chat session: ${sessionId}`);
            chatHistories.set(sessionId, {
                history: [
                    {
                        role: 'user',
                        parts: [{ text: SYSTEM_PROMPT }],
                    },
                    {
                        role: 'model',
                        parts: [{ text: 'Hello! I\'m Mateen\'s AI assistant. How can I help you today?' }],
                    },
                ]
            });
        }

        const chatData = chatHistories.get(sessionId);
        logInfo(`Starting chat with history of ${chatData.history.length} messages`);
        
        const chat = model.startChat({
            history: chatData.history,
            generationConfig: {
                maxOutputTokens: 1000,
                temperature: 0.7,
                topP: 0.9,
                topK: 40,
            },
        });

        // Send message and get response
        logInfo('Sending message to Gemini API...');
        const result = await chat.sendMessage(prompt);
        const response = await result.response;
        const text = response.text();
        
        logInfo('Received response from Gemini API');

        // Update chat history
        chatData.history.push(
            { role: 'user', parts: [{ text: prompt }] },
            { role: 'model', parts: [{ text }] }
        );

        // Limit history to last 10 messages to prevent context window issues
        if (chatData.history.length > 10) {
            chatData.history = chatData.history.slice(-10);
        }

        return text;
    } catch (error) {
        logError('Error in generateResponse:', error);
        if (error.message.includes('API key')) {
            throw new Error('Server configuration error: Invalid API key');
        } else if (error.message.includes('quota')) {
            throw new Error('I\'m currently experiencing high traffic. Please try again later.');
        } else {
            throw new Error('I apologize, but I\'m having trouble processing your request. Please try again.');
        }
    }
}

module.exports = {
    initializeGemini,
    generateResponse
};
