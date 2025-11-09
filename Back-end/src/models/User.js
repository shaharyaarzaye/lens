import mongoose from 'mongoose';
const { Schema } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["admin", "manager", "employee"],
    default: "employee",
  },
  createdAt: { type: Date, default: Date.now },
  lastLogin: Date,
  loginHistory: [Date],
});

export default mongoose.model("User", UserSchema);