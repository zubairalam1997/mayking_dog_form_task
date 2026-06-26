const cors = require("cors");
const express = require("express");
const dogRoutes = require("./routes/dogRoutes");
const { errorHandler, notFound } = require("./middleware/errorMiddleware");

const app = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
    methods: ["GET", "POST"],
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api", dogRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
