import express from 'express';
import Profile from '../models/Profile.js';
import { authMiddleware } from '../middleware/auth.js';
import { memoryStore } from '../utils/memoryStore.js';
import mongoose from 'mongoose';

const router = express.Router();

const isMongoConnected = function() {
  return mongoose.connection.readyState === 1;
};

router.get('/', async function(req, res) {
  try {
    let profile;
    if (isMongoConnected()) {
      profile = await Profile.findOne();
      if (!profile) {
        profile = await Profile.create(memoryStore.profile);
      }
    } else {
      profile = memoryStore.getProfile();
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

router.put('/', authMiddleware, async function(req, res) {
  try {
    let profile;
    if (isMongoConnected()) {
      profile = await Profile.findOneAndUpdate(
        {},
        { ...req.body },
        { new: true, upsert: true, runValidators: true }
      );
    } else {
      profile = memoryStore.updateProfile(req.body);
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

export default router;
