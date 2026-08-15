import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: Number, default: 80, min: 0, max: 100 },
  category: { type: String, default: 'Other' },
});

const profileSchema = new mongoose.Schema({
  name: { type: String, default: '小风' },
  title: { type: String, default: 'AI Application Developer' },
  titles: [{ type: String }],
  bio: { type: String, default: '' },
  avatar: { type: String },
  email: { type: String },
  github: { type: String },
  linkedin: { type: String },
  twitter: { type: String },
  skills: [skillSchema],
  statistics: {
    projects: { type: Number, default: 0 },
    visits: { type: Number, default: 0 },
    skills: { type: Number, default: 0 },
  },
}, { timestamps: true });

export default mongoose.model('Profile', profileSchema);
