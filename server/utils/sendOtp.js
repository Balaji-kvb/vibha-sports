import nodemailer from "nodemailer";
const sendOtp=async(email,otp)=>{
    const transporter = nodemailer.createTransport({
        secure: true,
        host: 'smtp.gmail.com',
        port: 465,
        auth: {
          user: 'vyaswanthraju18@gmail.com',
          pass: 'grbtsqjwafwsqtxj',
        },
      });
      const mailOptions = {
        from: `"VibhaSports Team" <vyaswanthraju18@gmail.com>`,
        to: email,
        subject: 'Your OTP to Play! 🏏',
        text: `Yo Champ! Your OTP is ${otp}. Use it in 10 mins to join VibhaSports! 🏀`,
      };
    await transporter.sendMail(mailOptions);

}
export default sendOtp;