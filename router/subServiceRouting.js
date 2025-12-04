const express = require("express");
const SubService = require("../model/subServiceModel");
const subserviceRouting = express.Router();

subserviceRouting.post("/subservice", async (req, res) => {
  try {
    const sdata = new SubService(req.body);
    const result = await sdata.save();
    if (result._id) {
      res.status(200).send({ message: "Sub Service Added Successful" });
    } else {
      res.status(400).send({ message: "Error While Adding Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

subserviceRouting.get("/subservicesp/:subsname", async (req, res) => {
  try {
    const subsname = req.params.subsname;
    const sdata = await SubService.findOne({ subSname: subsname });
    if (sdata) {
      res.status(200).send({ message: sdata });
    } else {
      res.status(400).send({ message: "Error While Adding Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

subserviceRouting.get("/subservice/:sername", async (req, res) => {
  try {
    const sername = req.params.sername;
    const sdata = await SubService.find({ sname: sername });
    if (sdata) {
      res.status(200).send({ message: sdata });
    } else {
      res.status(400).send({ message: "Error While Adding Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

module.exports = subserviceRouting;
