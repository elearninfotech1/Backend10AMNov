const express = require("express");
const nodemailer = require("nodemailer");
const Register = require("../model/registerModel");
const registerRouting = express.Router();

registerRouting.post("/register", async (req, res) => {
  try {
    const rdata = new Register(req.body);
    const result = await rdata.save();
    if (result._id) {
      res.status(200).send({ message: "Registration Successful" });
    } else {
      res.status(400).send({ message: "Registration Failed" });
    }
  } catch (err) {
    res.send(err);
  }
});

registerRouting.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const exists = await Register.findOne({ email: email });
    if (!exists) {
      res.send({ message: "Email not registered" });
    } else if (exists.password !== password) {
      res.send({ message: "Invalid Password" });
    } else {
      res.status(200).send({ message: "Valid" });
    }
  } catch (err) {
    res.send(err);
  }
});

registerRouting.post("/forgotpassword", async (req, res) => {
  try {
    const { email } = req.body;
    const exists = await Register.findOne({ email: email });
    if (!exists) {
      res.send({ message: "Email not registered" });
    }

    const password = exists.password;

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
      subject: "Forgot Password - Your Password Details",
      text: `Your password is: ${password}`,
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        res.send({ message: "Email sent" });
      }
    });
  } catch (err) {
    res.send(err);
  }
});

module.exports = registerRouting;
