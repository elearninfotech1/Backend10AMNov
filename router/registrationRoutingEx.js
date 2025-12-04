const express = require("express");
const connection = require("../dbconfig/dbconnect");
const registerRouting = express.Router();

registerRouting.post("/signup", (req, res) => {
  try {
    const { id, name, email, password, phone, address } = req.body;
    connection.query(
      `insert into register(id,name,email, password, phone,address) values ("${id}","${name}","${email}","${password}","${phone}","${address}")`,
      (err, result) => {
        if (err) throw err;
        res.send({ message: "Signup successfull", result });
      }
    );
  } catch (err) {
    res.send({
      message: "Error in inserting student data",
      error: err.message,
    });
  }
});

registerRouting.post("/login", (req, res) => {
  try {
    const { email, password } = req.body;
    connection.query(
      `select * from register where email="${email}" and password="${password}"`,
      (err, result) => {
        if (err) throw err;
        if (result.length > 0) {
          res.send(result);
        }

        connection.query(
          `select * from register where email="${email}"`,
          (err, result2) => {
            if (err) throw err;
            if (result2.length === 0) {
              res.send("Invalid Username");
            } else {
              res.send("Invalid Password");
            }
          }
        );
      }
    );
  } catch (err) {
    res.send({
      message: "Error in inserting student data",
      error: err.message,
    });
  }
});

module.exports = registerRouting;
