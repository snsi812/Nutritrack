import mongoose from "mongoose";

const weightLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    weight: { type: Number, required: true, min: 0 },
    date: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

weightLogSchema.index({ user: 1, date: -1 });

export default mongoose.model("WeightLog", weightLogSchema);
