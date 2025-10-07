const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

app.get("/ping", (req, res) => {
  res.send("pong");
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.send("pong");
});

app.listen(port, () => {
  console.log(`Serverul rulează pe http://localhost:${port}`);
});
