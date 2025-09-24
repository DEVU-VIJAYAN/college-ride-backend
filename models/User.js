import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["student", "teacher", "driver", "admin"], default: "student" },
  busAssigned: { type: String, default: null }
});

export default mongoose.model("User", userSchema);
