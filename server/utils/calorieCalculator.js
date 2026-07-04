// Mifflin-St Jeor Equation for BMR, then scaled by activity level and goal.

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,        // little or no exercise
  light: 1.375,          // light exercise 1-3 days/week
  moderate: 1.55,        // moderate exercise 3-5 days/week
  active: 1.725,         // hard exercise 6-7 days/week
  very_active: 1.9,      // very hard exercise & physical job
};

const GOAL_ADJUSTMENTS = {
  lose: -500,   // ~0.5kg/week deficit
  maintain: 0,
  gain: 500,    // ~0.5kg/week surplus
};

export function calculateDailyTargets({ age, height, weight, gender, activityLevel, goal }) {
  // height in cm, weight in kg
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || ACTIVITY_MULTIPLIERS.sedentary;
  const maintenance = bmr * multiplier;
  const adjustment = GOAL_ADJUSTMENTS[goal] ?? 0;
  const dailyCalories = Math.round(maintenance + adjustment);

  // Macro split: 30% protein, 40% carbs, 30% fat (grams), fiber ~14g per 1000 kcal
  const dailyProtein = Math.round((dailyCalories * 0.3) / 4);
  const dailyCarbs = Math.round((dailyCalories * 0.4) / 4);
  const dailyFat = Math.round((dailyCalories * 0.3) / 9);
  const dailyFiber = Math.round((dailyCalories / 1000) * 14);

  return {
    dailyCalories,
    dailyProtein,
    dailyCarbs,
    dailyFat,
    dailyFiber,
  };
}
