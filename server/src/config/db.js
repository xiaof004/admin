import mongoose from 'mongoose';

const connectDB = async function() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-portfolio';
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 2000,
    connectTimeoutMS: 2000,
  });
};

export default connectDB;
