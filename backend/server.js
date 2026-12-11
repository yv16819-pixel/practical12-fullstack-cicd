
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  process.env.MONGO_URL || "mongodb://localhost:27017/practical12"
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB error:", err.message));

const Item = mongoose.model(
  "Item",
  new mongoose.Schema({
    name: { type: String, required: true }
  })
);

app.get("/api", (req, res) => {
  res.json({ message: "Backend is working!" });
});

app.get("/api/items", async (req, res) => {
  try {
    res.json(await Item.find());
  } catch {
    res.status(500).json({ error: "Could not fetch items" });
  }
});

app.post("/api/items", async (req, res) => {
  try {
    const item = await Item.create({ name: req.body.name });
    res.status(201).json(item);
  } catch {
    res.status(400).json({ error: "Could not add item" });
  }
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
