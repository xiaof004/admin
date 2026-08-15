import express from 'express';
import Profile from '../models/Profile.js';
import { memoryStore } from '../utils/memoryStore.js';
import mongoose from 'mongoose';

const router = express.Router();

const isMongoConnected = function() {
  return mongoose.connection.readyState === 1;
};

router.post('/', async function(req, res) {
  try {
    let visits;
    if (isMongoConnected()) {
      const profile = await Profile.findOne();
      if (profile) {
        profile.statistics.visits = (profile.statistics.visits || 0) + 1;
        await profile.save();
        visits = profile.statistics.visits;
      } else {
        visits = 1;
      }
    } else {
      visits = memoryStore.incrementVisits();
    }
    res.json({ visits });
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/', async function(req, res) {
  try {
    let visits;
    if (isMongoConnected()) {
      const profile = await Profile.findOne();
      visits = profile?.statistics?.visits || 0;
    } else {
      visits = memoryStore.getVisits();
    }
    res.json({ visits });
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

export default router;
