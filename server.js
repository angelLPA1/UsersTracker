// file: server.js
const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.static(".")); // serve HTML and JSON files

app.get("/list", (req, res) => {
  const files = fs.readdirSync(".").filter(f => f.endsWith(".json"));
  res.json(files);
});

app.listen(9090, () => console.log("Server running on http://localhost:9090"));