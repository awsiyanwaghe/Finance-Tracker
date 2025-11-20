import nodemailer from 'nodemailer';

export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // Gmail requires secure true
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS, // APP PASSWORD
      },
    });

    const mailOptions = {
      from: `"Finance Tracker" <${process.env.SMTP_FROM}>`,
      to,
      subject,
      text,
      html: html || text,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log("Email sent:", result.messageId);
    return result;
  } catch (error) {
    console.error("Email sending error:", error);
    throw new Error("Email could not be sent");
  }
};
