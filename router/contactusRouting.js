const express = require("express");
const nodemailer = require("nodemailer");
const contactusRouting = express.Router();

contactusRouting.post("/contactus", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  console.log(name, email, phone, subject, message);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "elearninfotech1@gmail.com",
        pass: "ovgc yhpi mwyg budm",
      },
    });

    const mailOptions = {
      from: "elearninfotech1@gmail.com",
      to: email,
      subject: "Contact Us Info",
      text: `Name : ${name}\nEmail : ${email}\nPhone : ${phone}\nSubject : ${subject}\nMessage : ${message}`,
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        res.status(200).send({ message: "Email sent Successfully" });
      }
    });
  } catch (err) {
    res.send(err);
  }
});

module.exports = contactusRouting;
