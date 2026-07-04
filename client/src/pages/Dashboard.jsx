import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { foodAPI } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import ProgressCard from "../components/ProgressCard.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchToday() {
      try {
        const res = await foodAPI.getToday();
        setTotals(res.data.totals);
        setEntries(res.data.entries);
      } catch (err) {
        setError("Couldn't load today's data. Please refresh.");
      } finally {
        setLoading(false);
      }
    }
    fetchToday();
  }, []);

  const hasTargets = user?.dailyCalories > 0;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl text-ink">Today's Progress</h1>
        <Link
          to="/add-food"
          className="bg-clay text-cream font-medium px-5 py-2.5 rounded-full hover:bg-clay/90 transition-colors"
        >
          + Add Food
        </Link>
      </div>

      {!hasTargets && (
        <div className="bg-sage/15 text-moss text-sm rounded-lg px-4 py-3 mb-6">
          Set your age, height, weight, gender, activity level, and goal on your{" "}
          <Link to="/profile" className="font-medium underline">Profile</Link> to see personalized targets.
        </div>
      )}

      {error && <div className="bg-clay/10 text-clay text-sm rounded-lg px-4 py-3 mb-6">{error}</div>}

      {loading ? (
        <p className="text-ink/50">Loading...</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <ProgressCard label="Calories" current={totals.calories} target={user?.dailyCalories || 0} unit="kcal" />
          <ProgressCard label="Protein" current={totals.protein} target={user?.dailyProtein || 0} unit="g" />
          <ProgressCard label="Carbs" current={totals.carbs} target={user?.dailyCarbs || 0} unit="g" />
          <ProgressCard label="Fat" current={totals.fat} target={user?.dailyFat || 0} unit="g" />
          <ProgressCard label="Fiber" current={totals.fiber} target={user?.dailyFiber || 0} unit="g" />
        </div>
      )}

      <h2 className="font-display text-xl text-ink mb-4">Logged today</h2>
      {entries.length === 0 ? (
        <p className="text-ink/50 text-sm">Nothing logged yet — add your first meal above.</p>
      ) : (
        <div className="bg-white rounded-2xl border border-ink/5 divide-y divide-ink/5">
          {entries.map((e) => (
            <div key={e._id} className="flex items-center justify-between px-5 py-3">
              <span className="font-medium text-ink">{e.foodName}</span>
              <span className="text-sm text-ink/60">{e.calories} kcal</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
