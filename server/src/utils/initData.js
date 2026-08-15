import User from '../models/User.js';
import Project from '../models/Project.js';
import Profile from '../models/Profile.js';
import { memoryStore } from './memoryStore.js';

export async function initializeData(dbConnected) {
  if (!dbConnected) {
    console.log('Using in-memory storage');
    return;
  }

  try {
    // Create default admin user if not exists
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    
    const existingUser = await User.findOne({ username: adminUsername });
    if (!existingUser) {
      await User.create({ username: adminUsername, password: adminPassword });
      console.log('Default admin user created');
    }

    // Create default profile if not exists
    const existingProfile = await Profile.findOne();
    if (!existingProfile) {
      await Profile.create(memoryStore.profile);
      console.log('Default profile created');
    }

    // Create default projects if none exist
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(memoryStore.projects);
      console.log('Default projects created');
    }
  } catch (error) {
    console.error('Error initializing data:', error.message);
  }
}
