const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {

  res.json({
    message: "Lamport Bakery Backend Running"
  });

});

app.get("/logs", (req, res) => {

  res.json([
    "P1 entered Critical Section",
    "P2 entered Critical Section",
    "P3 entered Critical Section"
  ]);

});

const PORT = 5000;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});