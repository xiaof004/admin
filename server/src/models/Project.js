import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, default: '其他' },
  description: { type: String, required: true },
  fullDescription: { type: String },
  technologies: [{ type: String }],
  imageUrl: { type: String },
  githubUrl: { type: String },
  demoUrl: { type: String },
  status: { type: String, enum: ['active', 'development', 'completed'], default: 'development' },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
