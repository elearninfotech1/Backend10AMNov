const express = require("express");
const ServiceProvider = require("../model/serviceProviderModel");
const ServiceproviderRouting = express.Router();

ServiceproviderRouting.post("/serviceprovider", async (req, res) => {
  try {
    const sdata = new ServiceProvider(req.body);
    const result = await sdata.save();
    if (result._id) {
      res.status(200).send({ message: "Service Provider Added Successful" });
    } else {
      res.status(400).send({ message: "Error While Adding Service Provider" });
    }
  } catch (err) {
    res.send(err);
  }
});

ServiceproviderRouting.get("/serviceprovider/:subsname", async (req, res) => {
  try {
    const subsname = req.params.subsname;
    const sdata = await ServiceProvider.find({ subSname: subsname });
    if (sdata) {
      res.status(200).send({ message: sdata });
    } else {
      res
        .status(400)
        .send({ message: "Error While Fetching Service Provider" });
    }
  } catch (err) {
    res.send(err);
  }
});

module.exports = ServiceproviderRouting;
