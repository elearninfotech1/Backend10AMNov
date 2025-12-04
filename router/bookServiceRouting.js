const express = require("express");
const BookService = require("../model/bookServiceModel");
const bookseerviceRouting = express.Router();

bookseerviceRouting.post("/bookservice", async (req, res) => {
  try {
    const sdata = new BookService(req.body);
    const result = await sdata.save();
    if (result._id) {
      res.status(200).send({ message: "Service Booked Successful" });
    } else {
      res.status(400).send({ message: "Error While Booking the Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

module.exports = bookseerviceRouting;
