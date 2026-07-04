import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true }, // stored as bcrypt hash
    age: { type: Number },
    height: { type: Number }, // cm
    weight: { type: Number }, // kg
    gender: { type: String, enum: ["male", "female"] },
    activityLevel: {
      type: String,
      enum: ["sedentary", "light", "moderate", "active", "very_active"],
      default: "sedentary",
    },
    goal: { type: String, enum: ["lose", "maintain", "gain"], default: "maintain" },

    // Computed targets — recalculated whenever the inputs above change.
    dailyCalories: { type: Number, default: 0 },
    dailyProtein: { type: Number, default: 0 },
    dailyCarbs: { type: Number, default: 0 },
    dailyFat: { type: Number, default: 0 },
    dailyFiber: { type: Number, default: 0 },
    targetsUpdatedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
