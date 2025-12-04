const express = require("express");
const cors = require("cors");
const studentRouting = require("./router/studentRouting");
const employeeRouting = require("./router/employeeRouting");
const registerRouting = require("./router/registerRouting");
const serviceRouting = require("./router/serviceRouting");
const subserviceRouting = require("./router/subServiceRouting");
const serviceProviderRouting = require("./router/serviceProviderRouting");
const bookseerviceRouting = require("./router/bookServiceRouting");
const contactusRouting = require("./router/contactusRouting");

require("./dbconfig/dbconfig");
const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

app.use("/", studentRouting);
app.use("/", employeeRouting);
app.use("/", registerRouting);
app.use("/", serviceRouting);
app.use("/", subserviceRouting);
app.use("/", serviceProviderRouting);
app.use("/", bookseerviceRouting);
app.use("/", contactusRouting);

app.listen(port, () => console.log(`Server is running on port ${port}`));
