const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(express.json());
app.use(cors());

const Report = require("./models/Report");

// DB connection
mongoose.connect("mongodb://127.0.0.1:27017/reportsDB")
.then(()=>console.log("DB Connected"))
.catch(err=>console.log(err));

// ADD REPORT
app.post("/addReport", async (req, res) => {
  const report = new Report(req.body);
  await report.save();
  res.send(report);
});

// GET ALL REPORTS
app.get("/reports", async (req, res) => {
  const data = await Report.find();
  res.send(data);
});

// GET BY DATE
app.get("/reports/:date", async (req, res) => {
  const data = await Report.find({ date: req.params.date });
  res.send(data);
});


// server start
app.listen(5000, ()=>console.log("Server running"));