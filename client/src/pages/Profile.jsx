import { useState } from "react";
import { userAPI } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const ACTIVITY_OPTIONS = [
  { value: "sedentary", label: "Sedentary (little or no exercise)" },
  { value: "light", label: "Light (exercise 1-3 days/week)" },
  { value: "moderate", label: "Moderate (exercise 3-5 days/week)" },
  { value: "active", label: "Active (exercise 6-7 days/week)" },
  { value: "very_active", label: "Very active (hard exercise + physical job)" },
];

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    age: user?.age || "",
    height: user?.height || "",
    weight: user?.weight || "",
    gender: user?.gender || "male",
    activityLevel: user?.activityLevel || "sedentary",
    goal: user?.goal || "maintain",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await userAPI.updateProfile({
        ...form,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
      });
      updateUser(res.data);
      setMessage("Profile updated — your daily targets have been recalculated.");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't update your profile.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <h1 className="font-display text-3xl text-ink mb-2">Profile</h1>
      <p className="text-ink/60 text-sm mb-8">
        These details are used to calculate your daily calorie and macro targets.
      </p>

      {message && <div className="bg-sage/15 text-moss text-sm rounded-lg px-4 py-3 mb-6">{message}</div>}
      {error && <div className="bg-clay/10 text-clay text-sm rounded-lg px-4 py-3 mb-6">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">Name</label>
          <input
            type="text" name="name" value={form.name} onChange={handleChange} required
            className="w-full border border-ink/15 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Age</label>
            <input type="number" name="age" value={form.age} onChange={handleChange} min="1" required
              className="w-full border border-ink/15 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Height (cm)</label>
            <input type="number" name="height" value={form.height} onChange={handleChange} min="1" required
              className="w-full border border-ink/15 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Weight (kg)</label>
            <input type="number" name="weight" value={form.weight} onChange={handleChange} min="1" required
              className="w-full border border-ink/15 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">Gender</label>
          <select name="gender" value={form.gender} onChange={handleChange}
            className="w-full border border-ink/15 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">Activity Level</label>
          <select name="activityLevel" value={form.activityLevel} onChange={handleChange}
            className="w-full border border-ink/15 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss">
            {ACTIVITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">Goal</label>
          <select name="goal" value={form.goal} onChange={handleChange}
            className="w-full border border-ink/15 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss">
            <option value="lose">Lose weight</option>
            <option value="maintain">Maintain weight</option>
            <option value="gain">Gain weight</option>
          </select>
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-moss text-cream font-medium py-3 rounded-full hover:bg-moss/90 transition-colors disabled:opacity-60">
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>

      {user?.dailyCalories > 0 && (
        <div className="mt-8 bg-white rounded-2xl border border-ink/5 p-5">
          <h2 className="font-display text-lg text-ink mb-3">Your daily targets</h2>
          <div className="grid grid-cols-2 gap-2 text-sm text-ink/70">
            <span>Calories: <strong className="text-ink">{user.dailyCalories} kcal</strong></span>
            <span>Protein: <strong className="text-ink">{user.dailyProtein} g</strong></span>
            <span>Carbs: <strong className="text-ink">{user.dailyCarbs} g</strong></span>
            <span>Fat: <strong className="text-ink">{user.dailyFat} g</strong></span>
            <span>Fiber: <strong className="text-ink">{user.dailyFiber} g</strong></span>
          </div>
        </div>
      )}
    </div>
  );
}
