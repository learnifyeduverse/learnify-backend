const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Temporary user storage
let users = [];
let otps = {}; // store OTPs

// Nodemailer setup (use your Gmail + app password)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'learnify.eduverse@gmail.com',
    pass: 'qzudzohazstmlnux' // replace with generated app password
  }
});

// Send OTP endpoint
app.post("/send-otp", (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000); // 6 digit
  otps[email] = otp;

  const mailOptions = {
    from: 'learnify.eduverse@gmail.com',
    to: email,
    subject: 'Your Learnify OTP',
    text: `Your OTP is: ${otp}`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if(error) return res.status(500).json({message: 'Error sending OTP', error});
    res.json({message: 'OTP sent successfully'});
  });
});

// Registration endpoint
app.post("/register", (req, res) => {
  const { name, email, password, phone, otp } = req.body;

  // Check email only
  const existingUser = users.find(u => u.email === email);
  if(existingUser) return res.status(400).json({message: "User already exists"});

  if(!otps[email] || parseInt(otp) !== otps[email]) {
    return res.status(400).json({message: "Invalid OTP"});
  }

  const newUser = { name, email, password, phone };
  users.push(newUser);
  delete otps[email];

  res.json({message: "Registration successful", user: newUser});
});

// Login endpoint
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if(!user) return res.status(401).json({message: "Invalid credentials"});
  res.json({message: "Login successful", user});
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
