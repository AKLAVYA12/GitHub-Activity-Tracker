const express = require("express");
const cors = require("cors");
const repoRoutes = require("./routes/repoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "GitHub Tracker API is running" });
});

app.use("/api/repos", repoRoutes);

module.exports = app;
