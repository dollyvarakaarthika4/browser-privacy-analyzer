const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
mongoose.connect(
  'mongodb+srv://admin:admin@cluster0.ua36umw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
  .then(() => console.log('MongoDB Atlas connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Mongoose schema and model
const FingerprintSchema = new mongoose.Schema({
  userAgent: String,
  language: String,
  screenResolution: String,
  timezone: String,
  plugins: [String],
  canvasFingerprint: String,
  date: { type: Date, default: Date.now },
});

const Fingerprint = mongoose.model('Fingerprint', FingerprintSchema);

// API endpoint to save fingerprint data
app.post('/api/fingerprint', async (req, res) => {
  try {
    const newFingerprint = new Fingerprint(req.body);
    await newFingerprint.save();
    res.status(201).json({ message: 'Data saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});