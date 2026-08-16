import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { memoryStore } from '../utils/memoryStore.js';
import mongoose from 'mongoose';

const router = express.Router();

const isMongoConnected = function() {
  return mongoose.connection.readyState === 1;
};

// 获取所有文章
router.get('/', function(req, res) {
  try {
    const notes = memoryStore.getNotes();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

// 获取单篇文章
router.get('/:id', function(req, res) {
  try {
    const note = memoryStore.getNoteById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: '文章不存在' });
    }
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

// 创建文章
router.post('/', authMiddleware, function(req, res) {
  try {
    const { title, date, readTime, tags, excerpt, content } = req.body;
    if (!title || !excerpt) {
      return res.status(400).json({ message: '请提供标题和摘要' });
    }
    const note = memoryStore.createNote({
      title,
      date: date || new Date().toISOString().slice(0, 7),
      readTime: readTime || '5分钟',
      tags: tags || [],
      excerpt,
      content: content || '',
    });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

// 更新文章
router.put('/:id', authMiddleware, function(req, res) {
  try {
    const note = memoryStore.updateNote(req.params.id, req.body);
    if (!note) {
      return res.status(404).json({ message: '文章不存在' });
    }
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

// 删除文章
router.delete('/:id', authMiddleware, function(req, res) {
  try {
    const success = memoryStore.deleteNote(req.params.id);
    if (!success) {
      return res.status(404).json({ message: '文章不存在' });
    }
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

export default router;
