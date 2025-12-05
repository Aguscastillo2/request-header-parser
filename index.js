const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Ruta principal opcional
app.get("/", (req, res) => {
  res.send("Request Header Parser Microservice");
});

// Ruta solicitada por FCC
app.get("/api/whoami", (req, res) => {
  const ip = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;
  const language = req.headers["accept-language"];
  const software = req.headers["user-agent"];

  res.json({
    ipaddress: ip,
    language: language,
    software: software
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Servidor funcionando en puerto " + port);
});
