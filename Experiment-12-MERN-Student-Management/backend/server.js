import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true }));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api/students', async (_req, res, next) => {
  try { res.json(await Student.find().sort({ createdAt: -1 })); } catch (e) { next(e); }
});
app.post('/api/students', async (req, res, next) => {
  try { res.status(201).json(await Student.create(req.body)); } catch (e) { next(e); }
});
app.delete('/api/students/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid id' });
    const doc = await Student.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (e) { next(e); }
});
app.use((err, _req, res, _next) => res.status(400).json({ message: err.message }));
const port = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB');
  app.listen(port, '0.0.0.0', () => console.log(`Backend running on ${port}`));
} catch (e) { console.error('MongoDB connection failed:', e.message); process.exit(1); }
