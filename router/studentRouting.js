const express = require("express");
const Student = require("../model/studentModel");
const studentRouting = express.Router();

studentRouting.get("/student", async (req, res) => {
  try {
    const studentdata = await Student.find();
    res.send(studentdata);
  } catch (err) {
    res.send(err);
  }
});

studentRouting.post("/student", async (req, res) => {
  try {
    const studentdata = new Student(req.body);
    const result = await studentdata.save();
    res.send(result);
  } catch (err) {
    res.send(err);
  }
});

studentRouting.delete("/student/:sid", async (req, res) => {
  try {
    const sid = req.params.sid;
    const result = await Student.deleteOne({ _id: sid });
    res.send(result);
  } catch (err) {
    res.send(err);
  }
});

studentRouting.get("/student/:sid", async (req, res) => {
  try {
    const sid = req.params.sid;
    const studentdata = await Student.findOne({ _id: sid });
    res.send(studentdata);
  } catch (err) {
    res.send(err);
  }
});

studentRouting.put("/student/:sid", async (req, res) => {
  try {
    const sid = req.params.sid;
    const updatedData = req.body;
    const result = await Student.updateOne({ _id: sid }, { $set: updatedData });
    res.send(result);
  } catch (err) {
    res.send(err);
  }
});

module.exports = studentRouting;
