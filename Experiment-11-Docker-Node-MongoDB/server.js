import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
const app = express();
app.use(express.json());
const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  branch: { type: String, required: true }
}, { timestamps: true }));
app.get('/', (_req, res) => res.send('Student API is running'));
app.get('/students', async (_req, res) => res.json(await Student.find()));
app.post('/students', async (req, res) => res.status(201).json(await Student.create(req.body)));
const port = process.env.PORT || 3000;
try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB');
  app.listen(port, '0.0.0.0', () => console.log(`API running on port ${port}`));
} catch (err) { console.error(err.message); process.exit(1); }
