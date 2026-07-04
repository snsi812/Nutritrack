import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { foodAPI } from "../services/api.js";

const FIELDS = [
  { name: "foodName", label: "Food name", type: "text" },
  { name: "calories", label: "Calories", type: "number" },
  { name: "protein", label: "Protein (g)", type: "number" },
  { name: "carbs", label: "Carbs (g)", type: "number" },
  { name: "fat", label: "Fat (g)", type: "number" },
  { name: "fiber", label: "Fiber (g)", type: "number" },
];

export default function AddFood() {
  const [form, setForm] = useState({
    foodName: "", calories: "", protein: "", carbs: "", fat: "", fiber: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await foodAPI.addFood({
        foodName: form.foodName,
        calories: Number(form.calories),
        protein: Number(form.protein) || 0,
        carbs: Number(form.carbs) || 0,
        fat: Number(form.fat) || 0,
        fiber: Number(form.fiber) || 0,
      });
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't add this entry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl text-ink mb-8">Add Food</h1>

      {error && <div className="bg-clay/10 text-clay text-sm rounded-lg px-4 py-3 mb-6">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {FIELDS.map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-medium text-ink/70 mb-1">{f.label}</label>
            <input
              type={f.type}
              name={f.name}
              value={form[f.name]}
              onChange={handleChange}
              required={f.name === "foodName" || f.name === "calories"}
              min={f.type === "number" ? 0 : undefined}
              className="w-full border border-ink/15 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-moss"
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-moss text-cream font-medium py-3 rounded-full hover:bg-moss/90 transition-colors disabled:opacity-60"
        >
          {loading ? "Adding..." : "Add Food"}
        </button>
      </form>
    </div>
  );
}
