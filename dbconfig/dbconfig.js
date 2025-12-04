const mongoose = require("mongoose");
mongoose
  .connect(
    "mongodb+srv://elearninfotech3_db_user:0KlqiC9aLw0GG8Oo@mern10amnov.j7skky4.mongodb.net/?appName=MERN10AMNov"
  )
  .then((con) => {
    console.log("DB connected");
  })
  .catch((err) => {
    console.log("DB connection failed", err);
  });
