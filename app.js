const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
const charactersRoute = require("./routes/characters");
app.use("/api/characters", charactersRoute);

// test route
app.get("/", (req, res) => {
  res.send("Warhammer 40K API is running 🚀");
});

// start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

});