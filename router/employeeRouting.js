const express = require("express");
const Employee = require("../model/employeeModel");
const employeeRouting = express.Router();

employeeRouting.get("/employee", async (req, res) => {
  try {
    const employeedata = await Employee.find();
    if (employeedata.length > 0) {
      res.status(200).json({
        message: "Employee data fetched successfully",
        data: employeedata,
      });
    } else {
      res.status(200).json({ message: "No employee data found" });
    }
  } catch (err) {
    res.status(200).json({ message: "Error occurred", error: err });
  }
});

employeeRouting.post("/employee", async (req, res) => {
  try {
    const employeeData = new Employee(req.body);
    const result = await employeeData.save();
    if (result._id) {
      res
        .status(200)
        .json({ message: "Employee data saved successfully", data: result });
    } else {
      res.status(200).json({ message: "Failed to save employee data" });
    }
  } catch (err) {
    res.status(200).json({ message: "Error occurred", error: err });
  }
});

employeeRouting.delete("/employee/:eid", async (req, res) => {
  try {
    const eid = req.params.eid;
    const result = await Employee.deleteOne({ _id: eid });
    if (result.deletedCount > 0) {
      res.status(200).json({ message: "Employee data deleted successfully" });
    } else {
      res.status(200).json({ message: "No employee data found to delete" });
    }
  } catch (err) {
    res.status(200).json({ message: "Error occurred", error: err });
  }
});

employeeRouting.get("/employee/:eid", async (req, res) => {
  try {
    const eid = req.params.eid;
    const employeedata = await Employee.findOne({ _id: eid });
    if (employeedata) {
      res.status(200).json({
        message: "Employee data fetched successfully",
        data: employeedata,
      });
    } else {
      res.status(200).json({ message: "No employee data found" });
    }
  } catch (err) {
    res.status(200).json({ message: "Error occurred", error: err });
  }
});

employeeRouting.put("/employee/:eid", async (req, res) => {
  try {
    const eid = req.params.eid;
    const updatedData = req.body;
    const result = await Employee.updateOne(
      { _id: eid },
      { $set: updatedData }
    );
    if (result.modifiedCount > 0) {
      res.status(200).json({ message: "Employee data updated successfully" });
    } else {
      res.status(200).json({ message: "No changes made to employee data" });
    }
  } catch (err) {
    res.status(200).json({ message: "Error occurred", error: err });
  }
});

module.exports = employeeRouting;
