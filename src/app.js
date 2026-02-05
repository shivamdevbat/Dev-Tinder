const express = require("express");

const app = express();

app.use("/test", (req, res) => {
  res.send("test pe chalega");
});
app.use("/hello", (req, res) => {
  res.send("hello pe chalega");
});
app.use("/", (req, res) => {
  res.send("home page");
});

app.listen(3000, () => {
  console.log("Your server is successfully listening on port 3000");
});
