const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  // Create a transporter
  const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
      user: "d438b78cb26a84",
      pass: "27eb6e05cb890e",
    },
  });

  // Define the email options
  const mailOptions = {
    from: "Yash Lohia <hello@toursapi.com>",
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  // Send the email
  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
