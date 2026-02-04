// AI-assisted boilerplate

const express = require("express");
const webhookRoute = require("./routes/webhook");

const app = express();
app.use(express.json());

app.use("/webhook", webhookRoute);

module.exports = app;
