import WeightLog from "../models/WeightLog.js";
import User from "../models/User.js";

export async function addWeight(req, res) {
  try {
    const { weight, date } = req.body;
    if (weight === undefined) {
      return res.status(400).json({ message: "Weight is required" });
    }

    const entry = await WeightLog.create({
      user: req.userId,
      weight,
      date: date || new Date(),
    });

    // Keep the user's current weight in sync with the latest log.
    await User.findByIdAndUpdate(req.userId, { weight });

    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ message: "Failed to add weight entry", error: err.message });
  }
}

export async function getWeightHistory(req, res) {
  try {
    const entries = await WeightLog.find({ user: req.userId }).sort({ date: 1 });
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch weight history", error: err.message });
  }
}

export async function deleteWeight(req, res) {
  try {
    const entry = await WeightLog.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ message: "Weight entry not found" });
    res.json({ message: "Weight entry deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete weight entry", error: err.message });
  }
}
