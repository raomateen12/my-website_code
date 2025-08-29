const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs').promises;
const { logError } = require('../utils/logger');

let transporter;

// Initialize email service
const initializeEmailService = () => {
  try {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
      },
      tls: {
        // Do not fail on invalid certs
        rejectUnauthorized: process.env.NODE_ENV === 'production'
      }
    });

    // Verify connection configuration
    transporter.verify((error) => {
      if (error) {
        console.error('Error with email service configuration:', error);
      } else {
        console.log('Email service is ready to send messages');
      }
    });
  } catch (error) {
    console.error('Failed to initialize email service:', error);
    throw error;
  }
};

// Function to read email template
const readTemplate = async (templateName, data = {}) => {
  try {
    const templatePath = path.join(__dirname, '../emailTemplates', `${templateName}.html`);
    let template = await fs.readFile(templatePath, 'utf8');
    
    // Replace all placeholders with actual data
    Object.entries(data).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      template = template.replace(regex, value || '');
    });
    
    return template;
  } catch (error) {
    logError('Error reading email template:', error);
    throw new Error('Failed to load email template');
  }
};

// Send email to client (auto-response)
const sendClientAutoResponse = async (to, data) => {
  try {
    const html = await readTemplate('clientAutoResponse', {
      name: data.name || 'there',
      currentYear: new Date().getFullYear()
    });

    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Portfolio Bot'}" <${process.env.EMAIL_FROM_ADDRESS}>`,
      to,
      subject: data.subject || 'Thank you for reaching out!',
      html,
      replyTo: process.env.EMAIL_REPLY_TO || process.env.EMAIL_FROM_ADDRESS
    };

    await transporter.sendMail(mailOptions);
    console.log(`Auto-response email sent to ${to}`);
    return true;
  } catch (error) {
    logError('Error sending auto-response email:', error);
    throw new Error('Failed to send auto-response email');
  }
};

// Send notification to admin
const sendAdminNotification = async (to, data) => {
  try {
    const html = await readTemplate('adminNotification', {
      name: data.name || 'A website visitor',
      email: data.email,
      subject: data.subject || 'New Contact Form Submission',
      message: data.message || 'No message provided',
      date: new Date().toLocaleString(),
      currentYear: new Date().getFullYear()
    });

    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Portfolio Bot'}" <${process.env.EMAIL_FROM_ADDRESS}>`,
      to,
      subject: `New Contact: ${data.subject || 'No Subject'}`,
      html,
      replyTo: data.email || process.env.EMAIL_REPLY_TO
    };

    await transporter.sendMail(mailOptions);
    console.log(`Admin notification sent to ${to}`);
    return true;
  } catch (error) {
    logError('Error sending admin notification:', error);
    throw new Error('Failed to send admin notification');
  }
};

// Send custom email
const sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Portfolio Bot'}" <${process.env.EMAIL_FROM_ADDRESS}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
      replyTo: options.replyTo || process.env.EMAIL_REPLY_TO,
      attachments: options.attachments
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${options.to}: ${info.messageId}`);
    return info;
  } catch (error) {
    logError('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};

module.exports = {
  initializeEmailService,
  sendClientAutoResponse,
  sendAdminNotification,
  sendEmail
};
