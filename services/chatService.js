const { logInfo, logError } = require('../utils/logger');

// Portfolio data that the chatbot will use to respond to queries
const portfolioData = {
  about: "I'm a passionate full-stack developer with expertise in modern web technologies. I love building responsive, accessible, and performant web applications.",
  
  skills: [
    'React.js', 'Next.js', 'Node.js', 'TypeScript', 'JavaScript',
    'HTML5', 'CSS3', 'Tailwind CSS', 'MongoDB', 'PostgreSQL',
    'Git', 'Docker', 'AWS', 'RESTful APIs', 'GraphQL'
  ],
  
  services: [
    { 
      name: 'Web Development', 
      description: 'Building responsive and interactive web applications using modern frameworks.'
    },
    { 
      name: 'Frontend Development', 
      description: 'Creating beautiful and performant user interfaces with React and Next.js.'
    },
    { 
      name: 'Backend Development', 
      description: 'Developing robust and scalable server-side applications with Node.js.'
    },
    { 
      name: 'UI/UX Design', 
      description: 'Designing intuitive and user-friendly interfaces.'
    }
  ],
  
  projects: [
    {
      name: 'Portfolio Website',
      description: 'A modern portfolio website built with Next.js and Tailwind CSS.',
      technologies: ['Next.js', 'React', 'Tailwind CSS']
    },
    {
      name: 'E-commerce Platform',
      description: 'A full-stack e-commerce application with payment integration.',
      technologies: ['Node.js', 'React', 'MongoDB', 'Stripe']
    },
    {
      name: 'Task Management App',
      description: 'A collaborative task management application with real-time updates.',
      technologies: ['React', 'Node.js', 'WebSockets', 'PostgreSQL']
    }
  ],
  
  availability: {
    status: 'Available for new projects',
    notice: 'I typically respond to inquiries within 24 hours.',
    nextAvailable: 'Next availability starting next month.'
  },
  
  pricing: {
    hourlyRate: '$50 - $100',
    projectBased: 'Project-based pricing available upon request',
    note: 'Rates may vary based on project scope and requirements.'
  },
  
  contact: {
    email: 'raomateen2851@gmail.com',
    linkedin: 'https://linkedin.com/in/mateen-ahmad-saeed-8a0574252',
    github: 'https://github.com/raomateen12',
  }
};

// Initialize the chat service
function initializeChat() {
  logInfo('Chat service initialized');
  // Any initialization logic can go here
}

// Process incoming messages and generate responses
async function processMessage(message, email = null) {
  try {
    if (!message || typeof message !== 'string') {
      return "I'm sorry, I didn't understand that. Could you please rephrase your question?";
    }

    logInfo(`Processing message: ${message}${email ? ` from ${email}` : ''}`);
    
    const lowerMessage = message.toLowerCase().trim();
    
    // Check for greetings
    if (/(^|\s)(hi|hello|hey|greetings|hi there|hello there)\b/i.test(lowerMessage)) {
      return "Hello! I'm Mateen's AI assistant. How can I help you today? You can ask about my services, projects, skills, availability, or pricing.";
    }
    
    // Check for thank you
    if (/(thank|thanks|appreciate)\b/i.test(lowerMessage)) {
      return "You're welcome! Is there anything else you'd like to know about Mateen's portfolio or services?";
    }
    
    // Check for services
    if (/(service|what can you do|what do you offer|offerings|what services)/i.test(lowerMessage)) {
      const servicesList = portfolioData.services
        .map(s => `• ${s.name}: ${s.description}`)
        .join('\n');
      return `Here are the services I offer:\n\n${servicesList}\n\nWould you like more details about any of these services?`;
    }
    
    // Check for projects
    if (/(project|work|portfolio|showcase|what have you built)/i.test(lowerMessage)) {
      const projectsList = portfolioData.projects
        .map(p => `• ${p.name}: ${p.description}\n  Technologies: ${p.technologies.join(', ')}`)
        .join('\n\n');
      return `Here are some of my recent projects:\n\n${projectsList}\n\nWould you like to know more about any of these projects?`;
    }
    
    // Check for skills
    if (/(skill|technology|tech stack|what do you know|expertise|technologies)/i.test(lowerMessage)) {
      return `Here are some of my technical skills and technologies I work with:\n\n${portfolioData.skills.join(', ')}\n\nI'm always learning and expanding my skillset!`;
    }
    
    // Check for availability
    if (/(available|when can you start|hire|freelance|contract|availability|are you available)/i.test(lowerMessage)) {
      return `My current availability status:\n\n• Status: ${portfolioData.availability.status}\n• ${portfolioData.availability.notice}\n• ${portfolioData.availability.nextAvailable}\n\nFeel free to reach out to discuss your project timeline!`;
    }
    
    // Check for pricing
    if (/(how much|price|cost|rate|pricing|budget|how much do you charge)/i.test(lowerMessage)) {
      return `Here's some information about my rates and pricing:\n\n• Hourly Rate: ${portfolioData.pricing.hourlyRate}\n• ${portfolioData.pricing.projectBased}\n\n${portfolioData.pricing.note} Would you like to discuss a specific project?`;
    }
    
    // Check for contact information
    if (/(contact|email|phone|reach|get in touch|how to contact)/i.test(lowerMessage)) {
      return `You can reach out to me through the following channels:\n\n` +
        `• Email: ${portfolioData.contact.email}\n` +
        `• LinkedIn: ${portfolioData.contact.linkedin}\n` +
        `• GitHub: ${portfolioData.contact.github}\n` +
     
        `I typically respond within 24 hours. Is there a specific project or question you'd like to discuss?`;
    }
    
    // Check for about information
    if (/(who are you|about you|tell me about yourself|what do you do)/i.test(lowerMessage)) {
      return `${portfolioData.about}\n\nI specialize in creating modern web applications with a focus on user experience and clean code. You can ask me about my skills, projects, or services!`;
    }

    // Check for help
    if (/(help|what can you do|what do you know)/i.test(lowerMessage)) {
      return `I can help you with information about:\n` +
        `• My services and what I offer\n` +
        `• My past projects and experience\n` +
        `• My technical skills and expertise\n` +
        `• My availability for new projects\n` +
        `• Pricing and rates\n` +
        `• How to contact me\n\n` +
        `What would you like to know?`;
    }
    
    // Default response for unrecognized queries
    return "I'm not sure I understand. I can help you with information about my services, projects, skills, availability, or pricing. You can also ask 'help' to see what I can do. Could you try rephrasing your question?";
  } catch (error) {
    logError('Error processing chat message:', error);
    return "I'm sorry, I encountered an error while processing your request. Please try again later.";
  }
}

module.exports = {
  initializeChat,
  processMessage
};
