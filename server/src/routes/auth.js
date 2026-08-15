import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { authMiddleware, JWT_SECRET } from '../middleware/auth.js';
import { memoryStore } from '../utils/memoryStore.js';
import mongoose from 'mongoose';

const router = express.Router();

const isMongoConnected = function() {
  return mongoose.connection.readyState === 1;
};

router.post('/login', async function(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: '请提供用户名和密码' });
    }

    let user;

    if (isMongoConnected()) {
      user = await User.findOne({ username });
      if (!user) {
        return res.status(401).json({ message: '用户名或密码错误' });
      }
      const isValid = await user.comparePassword(password);
      if (!isValid) {
        return res.status(401).json({ message: '用户名或密码错误' });
      }
    } else {
      user = memoryStore.findByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ message: '用户名或密码错误' });
      }
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      _id: user._id,
      username: user.username,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/me', authMiddleware, async function(req, res) {
  try {
    res.json({
      _id: req.user.userId,
      username: req.user.username,
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

export default router;
