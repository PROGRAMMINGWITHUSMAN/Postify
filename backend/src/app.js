const express = require("express");
const cors = require('cors')
const app = express();
const router = require("./routes/post.route");
app.use(express.json());
app.use(cors())

app.use("/api", router);

module.exports = app;
