import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import profileRoutes from './routes/profile.js';
import uploadRoutes from './routes/upload.js';
import visitRoutes from './routes/visits.js';
import agentRoutes from './routes/agent.js';
import noteRoutes from './routes/notes.js';
import { initializeData } from './utils/initData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
let dbConnected = false;

// CORS - 开发环境允许所有来源，生产环境通过环境变量配置允许的前端域名
const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(function(s) { return s.trim(); })
  : true;

app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

async function startServer() {
  try {
    await connectDB();
    dbConnected = true;
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.log('MongoDB not available, using in-memory storage');
    dbConnected = false;
  }

  await initializeData(dbConnected);

  app.use('/api/auth', authRoutes);
  app.use('/api/projects', projectRoutes);
  app.use('/api/profile', profileRoutes);
  app.use('/api/upload', uploadRoutes);
  app.use('/api/visits', visitRoutes);
  app.use('/api/agent', agentRoutes);
  app.use('/api/notes', noteRoutes);

  app.get('/api/health', function(req, res) {
    res.json({ status: 'ok', dbConnected: dbConnected });
  });

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../../client/dist')));
    app.get('*', function(req, res) {
      res.sendFile(path.join(__dirname, '../../client/dist/index.html'));
    });
  }

  app.listen(PORT, function() {
    console.log('Server running on port ' + PORT);
    console.log('Admin login: admin / admin123');
  });
}

startServer();
