const express = require("express");
const cors = require('cors')

const app = express();

const router = require("./routes/post.route");

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}))

app.use(express.json());

app.use("/api", router);

app.get("/", (req, res) => {
  res.send("Backend is Running Successfully");
});

module.exports = app;
