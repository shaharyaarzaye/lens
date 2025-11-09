import mongoose from 'mongoose';
import config from '../env.js';

try {
  await mongoose.connect(config.MONGO_URI);
  console.log('Connected to MongoDB successfully!');
} catch (err) {
  console.log(err);
}