import express from 'express';
import Project from '../models/Project.js';
import { authMiddleware } from '../middleware/auth.js';
import { memoryStore } from '../utils/memoryStore.js';
import mongoose from 'mongoose';

const router = express.Router();

const isMongoConnected = function() {
  return mongoose.connection.readyState === 1;
};

router.get('/', async function(req, res) {
  try {
    let projects;
    if (isMongoConnected()) {
      projects = await Project.find().sort({ order: 1, createdAt: -1 });
    } else {
      projects = memoryStore.getProjects();
    }
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/:id', async function(req, res) {
  try {
    let project;
    if (isMongoConnected()) {
      project = await Project.findById(req.params.id);
    } else {
      project = memoryStore.getProjectById(req.params.id);
    }
    if (!project) {
      return res.status(404).json({ message: '项目不存在' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

router.post('/', authMiddleware, async function(req, res) {
  try {
    const { title, type, description, fullDescription, technologies, githubUrl, demoUrl, status, featured, imageUrl } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: '请提供项目名称和描述' });
    }

    let project;
    if (isMongoConnected()) {
      project = await Project.create({
        title,
        type,
        description,
        fullDescription,
        technologies: technologies || [],
        githubUrl,
        demoUrl,
        status,
        featured,
        imageUrl,
      });
    } else {
      project = memoryStore.createProject({
        title,
        type,
        description,
        fullDescription,
        technologies: technologies || [],
        githubUrl,
        demoUrl,
        status,
        featured,
        imageUrl,
      });
    }
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

router.put('/:id', authMiddleware, async function(req, res) {
  try {
    let project;
    if (isMongoConnected()) {
      project = await Project.findByIdAndUpdate(
        req.params.id,
        { ...req.body },
        { new: true, runValidators: true }
      );
    } else {
      project = memoryStore.updateProject(req.params.id, req.body);
    }
    if (!project) {
      return res.status(404).json({ message: '项目不存在' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

router.delete('/:id', authMiddleware, async function(req, res) {
  try {
    let success;
    if (isMongoConnected()) {
      const result = await Project.findByIdAndDelete(req.params.id);
      success = !!result;
    } else {
      success = memoryStore.deleteProject(req.params.id);
    }
    if (!success) {
      return res.status(404).json({ message: '项目不存在' });
    }
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ message: '服务器错误' });
  }
});

export default router;
