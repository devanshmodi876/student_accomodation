import nodemailer from 'nodemailer';

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Email templates
const emailTemplates = {
  welcome: (userName) => ({
    subject: 'Welcome to Student Accommodation App!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Welcome ${userName}!</h2>
        <p>Thank you for joining our student accommodation platform. We're excited to help you find the perfect place to stay.</p>
        <p>You can now:</p>
        <ul>
          <li>Search and filter properties</li>
          <li>Save your favorite accommodations</li>
          <li>Book properties directly</li>
          <li>Leave reviews and ratings</li>
        </ul>
        <p>If you have any questions, feel free to contact our support team.</p>
        <p>Best regards,<br>The Student Accommodation Team</p>
      </div>
    `
  }),

  bookingConfirmation: (bookingData) => ({
    subject: 'Booking Confirmation - Student Accommodation',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Booking Confirmed!</h2>
        <p>Hello ${bookingData.userName},</p>
        <p>Your booking has been confirmed. Here are the details:</p>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Property: ${bookingData.propertyTitle}</h3>
          <p><strong>Location:</strong> ${bookingData.propertyLocation}</p>
          <p><strong>Check-in:</strong> ${new Date(bookingData.checkIn).toLocaleDateString()}</p>
          <p><strong>Check-out:</strong> ${new Date(bookingData.checkOut).toLocaleDateString()}</p>
          <p><strong>Duration:</strong> ${bookingData.duration} days</p>
          <p><strong>Total Amount:</strong> ₹${bookingData.totalAmount}</p>
          <p><strong>Guests:</strong> ${bookingData.guests.adults} adults, ${bookingData.guests.children} children</p>
        </div>
        <p>Please contact the landlord if you have any questions about your stay.</p>
        <p>Thank you for choosing our platform!</p>
        <p>Best regards,<br>The Student Accommodation Team</p>
      </div>
    `
  }),

  bookingCancellation: (bookingData) => ({
    subject: 'Booking Cancelled - Student Accommodation',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Booking Cancelled</h2>
        <p>Hello ${bookingData.userName},</p>
        <p>Your booking has been cancelled. Here are the details:</p>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Property: ${bookingData.propertyTitle}</h3>
          <p><strong>Location:</strong> ${bookingData.propertyLocation}</p>
          <p><strong>Check-in:</strong> ${new Date(bookingData.checkIn).toLocaleDateString()}</p>
          <p><strong>Check-out:</strong> ${new Date(bookingData.checkOut).toLocaleDateString()}</p>
          <p><strong>Refund Amount:</strong> ₹${bookingData.refundAmount || 0}</p>
          <p><strong>Reason:</strong> ${bookingData.reason}</p>
        </div>
        <p>If you have any questions about the cancellation, please contact our support team.</p>
        <p>Best regards,<br>The Student Accommodation Team</p>
      </div>
    `
  }),

  newBookingNotification: (bookingData) => ({
    subject: 'New Booking Received - Student Accommodation',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Booking Received!</h2>
        <p>Hello ${bookingData.landlordName},</p>
        <p>You have received a new booking for your property. Here are the details:</p>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Property: ${bookingData.propertyTitle}</h3>
          <p><strong>Guest:</strong> ${bookingData.userName}</p>
          <p><strong>Email:</strong> ${bookingData.userEmail}</p>
          <p><strong>Phone:</strong> ${bookingData.userPhone}</p>
          <p><strong>Check-in:</strong> ${new Date(bookingData.checkIn).toLocaleDateString()}</p>
          <p><strong>Check-out:</strong> ${new Date(bookingData.checkOut).toLocaleDateString()}</p>
          <p><strong>Duration:</strong> ${bookingData.duration} days</p>
          <p><strong>Total Amount:</strong> ₹${bookingData.totalAmount}</p>
          <p><strong>Guests:</strong> ${bookingData.guests.adults} adults, ${bookingData.guests.children} children</p>
          ${bookingData.specialRequests ? `<p><strong>Special Requests:</strong> ${bookingData.specialRequests}</p>` : ''}
        </div>
        <p>Please log in to your account to confirm or manage this booking.</p>
        <p>Best regards,<br>The Student Accommodation Team</p>
      </div>
    `
  }),

  passwordReset: (userName, resetToken) => ({
    subject: 'Password Reset - Student Accommodation',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Password Reset Request</h2>
        <p>Hello ${userName},</p>
        <p>You have requested to reset your password. Click the button below to reset your password:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${process.env.FRONTEND_URL}/reset-password?token=${resetToken}" 
             style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
            Reset Password
          </a>
        </div>
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p>${process.env.FRONTEND_URL}/reset-password?token=${resetToken}</p>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this password reset, please ignore this email.</p>
        <p>Best regards,<br>The Student Accommodation Team</p>
      </div>
    `
  }),

  reviewNotification: (reviewData) => ({
    subject: 'New Review Received - Student Accommodation',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Review Received!</h2>
        <p>Hello ${reviewData.landlordName},</p>
        <p>You have received a new review for your property. Here are the details:</p>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3>Property: ${reviewData.propertyTitle}</h3>
          <p><strong>Reviewer:</strong> ${reviewData.userName}</p>
          <p><strong>Rating:</strong> ${reviewData.rating}/5 ⭐</p>
          <p><strong>Title:</strong> ${reviewData.title}</p>
          <p><strong>Comment:</strong> ${reviewData.comment}</p>
        </div>
        <p>You can respond to this review by logging into your account.</p>
        <p>Best regards,<br>The Student Accommodation Team</p>
      </div>
    `
  })
};

// Send email function
export const sendEmail = async (to, templateName, data) => {
  try {
    const transporter = createTransporter();
    const template = emailTemplates[templateName];
    
    if (!template) {
      throw new Error(`Email template '${templateName}' not found`);
    }

    const emailContent = typeof template === 'function' ? template(data) : template;

    const mailOptions = {
      from: `"Student Accommodation App" <${process.env.EMAIL_USER}>`,
      to,
      subject: emailContent.subject,
      html: emailContent.html
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Send welcome email
export const sendWelcomeEmail = async (userEmail, userName) => {
  return sendEmail(userEmail, 'welcome', userName);
};

// Send booking confirmation email
export const sendBookingConfirmationEmail = async (userEmail, bookingData) => {
  return sendEmail(userEmail, 'bookingConfirmation', bookingData);
};

// Send booking cancellation email
export const sendBookingCancellationEmail = async (userEmail, bookingData) => {
  return sendEmail(userEmail, 'bookingCancellation', bookingData);
};

// Send new booking notification to landlord
export const sendNewBookingNotificationEmail = async (landlordEmail, bookingData) => {
  return sendEmail(landlordEmail, 'newBookingNotification', bookingData);
};

// Send password reset email
export const sendPasswordResetEmail = async (userEmail, userName, resetToken) => {
  return sendEmail(userEmail, 'passwordReset', { userName, resetToken });
};

// Send review notification email
export const sendReviewNotificationEmail = async (landlordEmail, reviewData) => {
  return sendEmail(landlordEmail, 'reviewNotification', reviewData);
};

export default {
  sendEmail,
  sendWelcomeEmail,
  sendBookingConfirmationEmail,
  sendBookingCancellationEmail,
  sendNewBookingNotificationEmail,
  sendPasswordResetEmail,
  sendReviewNotificationEmail
};
