const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const MONGO_URL = process.env.MONGO_URL || "mongodb://mongo:27017/mydb";

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB Connected!"))
  .catch((err) => console.log("DB Error: ", err));

const ItemSchema = new mongoose.Schema({
  name: String
});

const Item = mongoose.model("Item", ItemSchema);

app.get("/api/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.post("/api/items", async (req, res) => {
  const newItem = new Item({ name: req.body.name });
  await newItem.save();
  res.json({ message: "Item Added!" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));

