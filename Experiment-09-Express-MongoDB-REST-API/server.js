import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
const app = express();
app.use(express.json());
const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true });
const Student = mongoose.model('Student', studentSchema);
app.get('/', (_req, res) => res.send('Student API is running'));
app.post('/students', async (req, res, next) => {
  try { res.status(201).json(await Student.create(req.body)); } catch (e) { next(e); }
});
app.get('/students', async (_req, res, next) => {
  try { res.json(await Student.find().sort({ createdAt: -1 })); } catch (e) { next(e); }
});
app.put('/students/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student id' });
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (e) { next(e); }
});
app.delete('/students/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid student id' });
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (e) { next(e); }
});
app.use((err, _req, res, _next) => {
  const status = err.name === 'ValidationError' || err.name === 'MongoServerError' ? 400 : 500;
  res.status(status).json({ message: err.code === 11000 ? 'rollNo already exists' : err.message });
});
const PORT = process.env.PORT || 3000;
try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB');
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}
