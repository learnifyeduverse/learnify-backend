const nodemailer = require("nodemailer");

async function testMail() {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "learnify.eduverse@gmail.com",
      pass: "qzudzohazstmlnux"
    }
  });

  try {
    let info = await transporter.sendMail({
      from: '"Learnify" <learnify.eduverse@gmail.com>',
      to: "raj.yash.yr0@gmail.com",
      subject: "Test Email",
      text: "Hello! This is a test email."
    });
    console.log("✅ Email sent:", info.response);
  } catch (err) {
    console.log("❌ Error sending email:", err);
  }
}

testMail();
