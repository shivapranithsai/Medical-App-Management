const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

/* ================= DATABASE CONNECTION ================= */

mongoose.connect('mongodb://127.0.0.1:27017/medicinedb')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ================= SCHEMA ================= */

const medicineSchema = new mongoose.Schema({
  medicineid: Number,
  medicinename: String,
  usage: String,
  stock: Number,
  price: Number
});

const Medicine = mongoose.model('Medicine', medicineSchema);

/* ================= APIs ================= */

// GET ALL
app.get('/api/v1/getallmedicines', async (req, res) => {
  const medicines = await Medicine.find();
  res.json({ success: true, medicines });
});

// CREATE
app.post('/api/v1/createmedicine', async (req, res) => {
  await Medicine.create(req.body);
  res.json({ success: true });
});

// DELETE
app.delete('/api/v1/delmedicine/:id', async (req, res) => {
  const id = Number(req.params.id);
  await Medicine.deleteOne({ medicineid: id });
  res.json({ success: true });
});

// GET BY ID
app.get('/api/v1/getmedicine/:id', async (req, res) => {
  const id = Number(req.params.id);
  const medicine = await Medicine.findOne({ medicineid: id });
  res.json({ success: true, medicine });
});

// UPDATE
app.put('/api/v1/updmedicine/:id', async (req, res) => {
  const id = Number(req.params.id);
  await Medicine.updateOne({ medicineid: id }, req.body);
  res.json({ success: true });
});

/* ================= SERVER ================= */

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});