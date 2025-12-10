const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();
const { generatePDF } = require("../utils/pdf");
const { generateICal } = require("../utils/ical");
const { generateQR } = require("../utils/qr");
// Load .env in case route file loads first
require("dotenv").config();

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Route to send OTP
router.post("/sendOtp/:email", async (req, res) => {
  const email = req.params.email;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: "Your OTP for Verification",
      text: `Your OTP is: ${otp}`,
    });

    res.json({
      message: "OTP sent successfully",
      otp: otp, // return only for testing
    });
  } catch (err) {
    res.status(500).json({
      message: "Error sending email",
      error: err,
    });
  }
});

router.post("/sendBooking", async (req, res) => {
  const { email, subject, html, booking } = req.body;

  const pdfBuffer = await generatePDF(booking);
  const qrBuffer = await generateQR(booking.slotId);
  const icalBuffer = generateICal(booking);

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject,
    html,
    attachments: [
      { filename: "receipt.pdf", content: pdfBuffer },
      { filename: "qr.png", content: qrBuffer },
      { filename: "event.ics", content: icalBuffer },
    ],
  };

  transporter.sendMail(mailOptions, () => {
    res.json({ success: true, message: "Booking email sent" });
  });
});

module.exports = router;
