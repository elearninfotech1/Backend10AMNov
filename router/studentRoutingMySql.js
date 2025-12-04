const express = require("express");
const connection = require("../dbconfig/dbconnect");
const stuRouting = express.Router();

stuRouting.post("/student", (req, res) => {
  try {
    const { id, name, address } = req.body;
    connection.query(
      `insert into emp(id,name,address) values ("${id}","${name}","${address}")`,
      (err, result) => {
        if (err) throw err;
        res.send({ message: "Student data inserted successfully", result });
      }
    );
  } catch (err) {
    res.send({
      message: "Error in inserting student data",
      error: err.message,
    });
  }
});

stuRouting.get("/student", (req, res) => {
  try {
    connection.query(`select * from emp`, (err, result) => {
      if (err) throw err;
      res.send(result);
    });
  } catch (err) {
    res.send({
      message: "Error in fetching student data",
      error: err.message,
    });
  }
});

stuRouting.get("/student/:sid", (req, res) => {
  try {
    const sid = req.params.sid;
    connection.query(`select * from emp where id=${sid}`, (err, result) => {
      if (err) throw err;
      res.send(result);
    });
  } catch (err) {
    res.send({
      message: "Error in fetching student data",
      error: err.message,
    });
  }
});

stuRouting.delete("/student/:sid", (req, res) => {
  try {
    const sid = req.params.sid;
    connection.query(`delete from emp where id=${sid}`, (err, result) => {
      if (err) throw err;
      res.send({ message: "Student data deleted successfully", result });
    });
  } catch (err) {
    res.send({
      message: "Error in deleting student data",
      error: err.message,
    });
  }
});

stuRouting.put("/student/:sid", (req, res) => {
  try {
    const sid = req.params.sid;
    const { id, name, address } = req.body;

    connection.query(
      `update emp set name="${name}", address="${address}" where id=${sid}`,
      (err, result) => {
        if (err) throw err;
        res.send({ message: "Student data updated successfully", result });
      }
    );
  } catch (err) {
    res.send({
      message: "Error in updating student data",
      error: err.message,
    });
  }
});

module.exports = stuRouting;
