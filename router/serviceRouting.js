const express = require("express");
const Service = require("../model/serviceModel");
const serviceRouting = express.Router();

serviceRouting.post("/service", async (req, res) => {
  try {
    const sdata = new Service(req.body);
    const result = await sdata.save();
    if (result._id) {
      res.status(200).send({ message: "Service Added Successful" });
    } else {
      res.status(400).send({ message: "Error While Adding Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

serviceRouting.get("/service", async (req, res) => {
  try {
    const sdata = await Service.find();
    if (sdata.length > 0) {
      res.status(200).send({ message: sdata });
    } else {
      res.status(400).send({ message: "No Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

serviceRouting.delete("/service/:sid", async (req, res) => {
  try {
    const sid = req.params.sid;
    const result = await Service.deleteOne({ _id: sid });
    if (result.deletedCount > 0) {
      res.status(200).send({ message: "Service Deleted Successfully" });
    } else {
      res.status(200).send({ message: "Error While Deleting Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

serviceRouting.get("/service/:sername", async (req, res) => {
  try {
    const sername = req.params.sername;
    const sdata = await Service.find({ sname: sername });
    if (sdata) {
      res.status(200).send({ message: sdata });
    } else {
      res.status(400).send({ message: "Error While Fetch Service" });
    }
  } catch (err) {
    res.send(err);
  }
});

module.exports = serviceRouting;
