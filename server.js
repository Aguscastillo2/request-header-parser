const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Request Header Parser Microservice");
});

// Ruta requerida por freeCodeCamp
app.get("/api/whoami", (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.headers["accept-language"],
    software: req.headers["user-agent"],
  });
});

// Puerto
const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Servidor funcionando en puerto " + port);
});
