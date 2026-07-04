import User from "../models/User.js";
import { calculateDailyTargets } from "../utils/calorieCalculator.js";

export async function updateProfile(req, res) {
  try {
    const { name, age, height, weight, gender, activityLevel, goal } = req.body;

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (name !== undefined) user.name = name;
    if (age !== undefined) user.age = age;
    if (height !== undefined) user.height = height;
    if (weight !== undefined) user.weight = weight;
    if (gender !== undefined) user.gender = gender;
    if (activityLevel !== undefined) user.activityLevel = activityLevel;
    if (goal !== undefined) user.goal = goal;

    // Recalculate targets whenever the inputs that drive them change.
    if (user.age && user.height && user.weight && user.gender) {
      const targets = calculateDailyTargets({
        age: user.age,
        height: user.height,
        weight: user.weight,
        gender: user.gender,
        activityLevel: user.activityLevel,
        goal: user.goal,
      });
      user.dailyCalories = targets.dailyCalories;
      user.dailyProtein = targets.dailyProtein;
      user.dailyCarbs = targets.dailyCarbs;
      user.dailyFat = targets.dailyFat;
      user.dailyFiber = targets.dailyFiber;
      user.targetsUpdatedAt = new Date();
    }

    await user.save();

    const obj = user.toObject();
    delete obj.password;
    res.json(obj);
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile", error: err.message });
  }
}
