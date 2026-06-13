import { Router } from 'express';
import mongoose from 'mongoose';
import Recommendation from '../models/Recommendation.js';
import { generateBirthChart } from '../services/astrology.js';

const router = Router();

function mongooseConnected() {
  return mongoose.connection.readyState === 1;
}

router.post('/generate', async (req, res) => {
  try {
    const { name, dateOfBirth, timeOfBirth, placeOfBirth } = req.body;

    if (!dateOfBirth || !timeOfBirth || !placeOfBirth) {
      return res.status(400).json({
        error: 'Date of birth, time of birth, and place of birth are required.',
      });
    }

    const result = generateBirthChart({
      name,
      dateOfBirth,
      timeOfBirth,
      placeOfBirth,
    });

    let saved = null;
    if (mongooseConnected()) {
      saved = await Recommendation.create({
        name: result.name,
        dateOfBirth,
        timeOfBirth,
        placeOfBirth,
        chart: result.chart,
        recommendations: result.recommendations,
        summary: result.summary,
      });
    }

    res.json({ ...result, id: saved?._id || null });
  } catch (error) {
    console.error('Chart generation error:', error);
    res.status(500).json({ error: 'Failed to generate birth chart.' });
  }
});

router.get('/history', async (req, res) => {
  try {
    if (!mongooseConnected()) {
      return res.json([]);
    }

    const records = await Recommendation.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .select('name dateOfBirth placeOfBirth chart recommendations summary createdAt');

    res.json(records);
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch history.' });
  }
});

router.get('/history/:id', async (req, res) => {
  try {
    if (!mongooseConnected()) {
      return res.status(503).json({ error: 'Database not connected.' });
    }

    const record = await Recommendation.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ error: 'Record not found.' });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch record.' });
  }
});

export default router;
