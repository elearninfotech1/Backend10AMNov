const express = require("express");
const cors = require("cors");
const stuRouting = require("./router/studentRoutingMySql");
const registerRouting = require("./router/registrationRoutingEx");

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

app.use("/", stuRouting);
app.use("/", registerRouting);

app.listen(port, () => console.log(`Server is running on port ${port}`));
