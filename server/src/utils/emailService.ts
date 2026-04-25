import nodemailer from 'nodemailer';
import { config } from '../config/environment.js';

// Create transporter (configure with your email service)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendBookingConfirmation = async (
  email: string,
  bookingData: {
    bookingId: string;
    guestName: string;
    roomName: string;
    checkIn: Date;
    checkOut: Date;
    totalPrice: number;
  }
): Promise<void> => {
  try {
    // Only send email if SMTP is configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email not configured. Skipping email send.');
      console.log('Booking confirmation:', bookingData);
      return;
    }

    const mailOptions = {
      from: `"Luxury PH Hotel" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Booking Confirmation - Luxury PH Hotel',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #000; color: #fff; padding: 20px; text-align: center; }
              .content { padding: 20px; background-color: #f9f9f9; }
              .booking-details { background-color: #fff; padding: 20px; margin: 20px 0; border-left: 4px solid #d4af37; }
              .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
              h1 { margin: 0; }
              h2 { color: #d4af37; }
              .detail-row { margin: 10px 0; }
              .label { font-weight: bold; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Luxury PH Hotel</h1>
              </div>
              <div class="content">
                <h2>Booking Confirmation</h2>
                <p>Dear ${bookingData.guestName},</p>
                <p>Thank you for choosing Luxury PH Hotel. Your reservation has been confirmed!</p>
                
                <div class="booking-details">
                  <h3>Booking Details</h3>
                  <div class="detail-row">
                    <span class="label">Booking ID:</span> ${bookingData.bookingId}
                  </div>
                  <div class="detail-row">
                    <span class="label">Room:</span> ${bookingData.roomName}
                  </div>
                  <div class="detail-row">
                    <span class="label">Check-in:</span> ${new Date(bookingData.checkIn).toLocaleDateString()}
                  </div>
                  <div class="detail-row">
                    <span class="label">Check-out:</span> ${new Date(bookingData.checkOut).toLocaleDateString()}
                  </div>
                  <div class="detail-row">
                    <span class="label">Total Amount:</span> $${bookingData.totalPrice.toFixed(2)}
                  </div>
                </div>

                <p>We look forward to welcoming you to Luxury PH Hotel!</p>
                <p>If you have any questions, please don't hesitate to contact us.</p>
              </div>
              <div class="footer">
                <p>Luxury PH Hotel, Manila</p>
                <p>This is an automated message. Please do not reply to this email.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Booking confirmation email sent to ${email}`);
  } catch (error) {
    console.error('Error sending email:', error);
    // Don't throw error - email failure shouldn't break booking
  }
};

