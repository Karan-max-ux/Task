const express = require("express");
const mongoose = require("mongoose");
const Books = require("./models/BookModel");
require("dotenv").config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => console.log(err));
//Route for creating one student record
app.post("/Book", async (req, res) => {
  try {
    const student = await Books.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
//Read individual User
app.get("/Book/:name", async (req, res) => {
  try {
    const student = await Books.findById(req.params.id);
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}); //Delte as user
app.delete("/Book/:name", async (req, res) => {
  try {
    const student = await Books.findByIdAndDelete(req.params.id);
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/Book/:name", async (req, res) => {
  try {
    const student = await Books.findByIdAndUpdate(req.params.id,
        req.body,
        {
            new:true,
            runValidation:true
        }
    );
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
//Route for get all student data
app.get("/Book", async (req, res) => {
  try {
    const student = await Books.find();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});