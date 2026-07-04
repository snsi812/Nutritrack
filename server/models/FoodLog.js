import mongoose from "mongoose";

const foodLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    foodName: { type: String, required: true, trim: true },
    calories: { type: Number, required: true, min: 0 },
    protein: { type: Number, required: true, min: 0 },
    carbs: { type: Number, required: true, min: 0 },
    fat: { type: Number, required: true, min: 0 },
    fiber: { type: Number, required: true, min: 0 },
    datetime: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

foodLogSchema.index({ user: 1, datetime: -1 });

export default mongoose.model("FoodLog", foodLogSchema);
