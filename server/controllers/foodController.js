import FoodLog from "../models/FoodLog.js";

export async function addFood(req, res) {
  try {
    const { foodName, calories, protein, carbs, fat, fiber, datetime } = req.body;

    if (!foodName || calories === undefined) {
      return res.status(400).json({ message: "Food name and calories are required" });
    }

    const entry = await FoodLog.create({
      user: req.userId,
      foodName,
      calories,
      protein: protein || 0,
      carbs: carbs || 0,
      fat: fat || 0,
      fiber: fiber || 0,
      datetime: datetime || new Date(),
    });

    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ message: "Failed to add food entry", error: err.message });
  }
}

export async function getTodayFood(req, res) {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const entries = await FoodLog.find({
      user: req.userId,
      datetime: { $gte: startOfDay, $lte: endOfDay },
    }).sort({ datetime: -1 });

    const totals = entries.reduce(
      (acc, e) => {
        acc.calories += e.calories;
        acc.protein += e.protein;
        acc.carbs += e.carbs;
        acc.fat += e.fat;
        acc.fiber += e.fiber;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );

    res.json({ entries, totals });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch today's food", error: err.message });
  }
}

export async function getFoodHistory(req, res) {
  try {
    const entries = await FoodLog.find({ user: req.userId }).sort({ datetime: -1 }).limit(200);
    res.json(entries);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch food history", error: err.message });
  }
}

export async function updateFood(req, res) {
  try {
    const entry = await FoodLog.findOne({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ message: "Food entry not found" });

    const { foodName, calories, protein, carbs, fat, fiber, datetime } = req.body;
    if (foodName !== undefined) entry.foodName = foodName;
    if (calories !== undefined) entry.calories = calories;
    if (protein !== undefined) entry.protein = protein;
    if (carbs !== undefined) entry.carbs = carbs;
    if (fat !== undefined) entry.fat = fat;
    if (fiber !== undefined) entry.fiber = fiber;
    if (datetime !== undefined) entry.datetime = datetime;

    await entry.save();
    res.json(entry);
  } catch (err) {
    res.status(500).json({ message: "Failed to update food entry", error: err.message });
  }
}

export async function deleteFood(req, res) {
  try {
    const entry = await FoodLog.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ message: "Food entry not found" });
    res.json({ message: "Food entry deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete food entry", error: err.message });
  }
}
