import nodemailer from "nodemailer";
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
    secure: true,
    host: 'smtp.gmail.com',
    port: 465,
    auth: {
        user: process.env.EMAIL_USER || 'vyaswanthraju18@gmail.com',
        pass: process.env.EMAIL_PASS || 'grbtsqjwafwsqtxj',
    },
});

// Send booking confirmation email
export const sendBookingConfirmation = async (email, userName, bookingDetails) => {
    const { court, date, slots, type, totalPrice, bookingId } = bookingDetails;

    const slotTimings = slots.map(slot => `${slot.startTime} - ${slot.endTime}`).join(', ');

    const mailOptions = {
        from: `"VibhaSports Team" <${process.env.EMAIL_USER || 'vyaswanthraju18@gmail.com'}>`,
        to: email,
        subject: '🎉 Booking Confirmed - VibhaSports',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">🏏 Booking Confirmed!</h1>
        </div>
        
        <div style="padding: 30px; background: white;">
          <p style="font-size: 16px; color: #333;">Hi <strong>${userName}</strong>,</p>
          <p style="font-size: 16px; color: #333;">Great news! Your slot booking has been confirmed.</p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #22c55e; margin-top: 0;">Booking Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Booking ID:</td>
                <td style="padding: 10px 0; color: #333;">${bookingId || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Court:</td>
                <td style="padding: 10px 0; color: #333;">${court}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Date:</td>
                <td style="padding: 10px 0; color: #333;">${new Date(date).toDateString()}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Time Slots:</td>
                <td style="padding: 10px 0; color: #333;">${slotTimings}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Duration:</td>
                <td style="padding: 10px 0; color: #333;">${type}</td>
              </tr>
              <tr style="border-top: 2px solid #22c55e;">
                <td style="padding: 10px 0; color: #666; font-weight: bold; font-size: 18px;">Total Amount:</td>
                <td style="padding: 10px 0; color: #22c55e; font-weight: bold; font-size: 18px;">₹${totalPrice}</td>
              </tr>
            </table>
          </div>
          
          <div style="background: #fef3c7; padding: 15px; border-left: 4px solid #f59e0b; border-radius: 4px; margin: 20px 0;">
            <p style="margin: 0; color: #92400e;">
              <strong>⚠️ Payment Pending:</strong> Please pay ₹${totalPrice} at the reception before your slot time.
            </p>
          </div>
          
          <div style="background: #dbeafe; padding: 15px; border-left: 4px solid #3b82f6; border-radius: 4px; margin: 20px 0;">
            <p style="margin: 0; color: #1e40af;">
              <strong>ℹ️ Important:</strong> Please arrive 10 minutes before your slot time. Late arrivals may result in reduced playing time.
            </p>
          </div>
          
          <p style="font-size: 14px; color: #666; margin-top: 30px;">
            Cancellation Policy: You can cancel your booking at least 2 hours before the slot time.
          </p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          
          <p style="font-size: 14px; color: #666;">
            See you on the court! 🏏<br>
            <strong>VibhaSports Team</strong>
          </p>
        </div>
        
        <div style="background: #f8fafc; padding: 15px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="font-size: 12px; color: #666; margin: 0;">
            Questions? Contact us at vyaswanthraju18@gmail.com
          </p>
        </div>
      </div>
    `,
    };

    await transporter.sendMail(mailOptions);
};

// Send cancellation email
export const sendCancellationEmail = async (email, userName, bookingDetails) => {
    const { court, date, slots, type, bookingId } = bookingDetails;

    const slotTimings = slots.map(slot => `${slot.startTime} - ${slot.endTime}`).join(', ');

    const mailOptions = {
        from: `"VibhaSports Team" <${process.env.EMAIL_USER || 'vyaswanthraju18@gmail.com'}>`,
        to: email,
        subject: '❌ Booking Cancelled - VibhaSports',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <div style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">❌ Booking Cancelled</h1>
        </div>
        
        <div style="padding: 30px; background: white;">
          <p style="font-size: 16px; color: #333;">Hi <strong>${userName}</strong>,</p>
          <p style="font-size: 16px; color: #333;">Your booking has been cancelled as requested.</p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #ef4444; margin-top: 0;">Cancelled Booking Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Booking ID:</td>
                <td style="padding: 10px 0; color: #333;">${bookingId || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Court:</td>
                <td style="padding: 10px 0; color: #333;">${court}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Date:</td>
                <td style="padding: 10px 0; color: #333;">${new Date(date).toDateString()}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Time Slots:</td>
                <td style="padding: 10px 0; color: #333;">${slotTimings}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Duration:</td>
                <td style="padding: 10px 0; color: #333;">${type}</td>
              </tr>
            </table>
          </div>
          
          <p style="font-size: 16px; color: #333;">
            We hope to see you booking with us again soon! 🏏
          </p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          
          <p style="font-size: 14px; color: #666;">
            <strong>VibhaSports Team</strong>
          </p>
        </div>
        
        <div style="background: #f8fafc; padding: 15px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="font-size: 12px; color: #666; margin: 0;">
            Questions? Contact us at vyaswanthraju18@gmail.com
          </p>
        </div>
      </div>
    `,
    };

    await transporter.sendMail(mailOptions);
};

// Send payment confirmation email
export const sendPaymentConfirmation = async (email, userName, bookingDetails) => {
    const { court, date, slots, type, totalPrice, bookingId } = bookingDetails;

    const slotTimings = slots.map(slot => `${slot.startTime} - ${slot.endTime}`).join(', ');

    const mailOptions = {
        from: `"VibhaSports Team" <${process.env.EMAIL_USER || 'vyaswanthraju18@gmail.com'}>`,
        to: email,
        subject: '✅ Payment Confirmed - VibhaSports',
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">✅ Payment Received</h1>
        </div>
        
        <div style="padding: 30px; background: white;">
          <p style="font-size: 16px; color: #333;">Hi <strong>${userName}</strong>,</p>
          <p style="font-size: 16px; color: #333;">Your payment has been confirmed! You're all set to play.</p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #10b981; margin-top: 0;">Payment Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Booking ID:</td>
                <td style="padding: 10px 0; color: #333;">${bookingId || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Court:</td>
                <td style="padding: 10px 0; color: #333;">${court}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Date:</td>
                <td style="padding: 10px 0; color: #333;">${new Date(date).toDateString()}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Time Slots:</td>
                <td style="padding: 10px 0; color: #333;">${slotTimings}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #666; font-weight: bold;">Duration:</td>
                <td style="padding: 10px 0; color: #333;">${type}</td>
              </tr>
              <tr style="border-top: 2px solid #10b981;">
                <td style="padding: 10px 0; color: #666; font-weight: bold; font-size: 18px;">Amount Paid:</td>
                <td style="padding: 10px 0; color: #10b981; font-weight: bold; font-size: 18px;">₹${totalPrice}</td>
              </tr>
            </table>
          </div>
          
          <div style="background: #d1fae5; padding: 15px; border-left: 4px solid #10b981; border-radius: 4px; margin: 20px 0;">
            <p style="margin: 0; color: #065f46;">
              <strong>✅ Payment Status:</strong> Confirmed
            </p>
          </div>
          
          <p style="font-size: 16px; color: #333;">
            Show this email at the reception if needed. See you at the game! 🏏
          </p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          
          <p style="font-size: 14px; color: #666;">
            Enjoy your game!<br>
            <strong>VibhaSports Team</strong>
          </p>
        </div>
        
        <div style="background: #f8fafc; padding: 15px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="font-size: 12px; color: #666; margin: 0;">
            Questions? Contact us at vyaswanthraju18@gmail.com
          </p>
        </div>
      </div>
    `,
    };

    await transporter.sendMail(mailOptions);
};

export default { sendBookingConfirmation, sendCancellationEmail, sendPaymentConfirmation };
