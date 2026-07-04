import { useState, useEffect } from "react";
import { foodAPI } from "../services/api.js";

export default function History() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await foodAPI.getHistory();
        setEntries(res.data);
      } catch (err) {
        setError("Couldn't load your history. Please refresh.");
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  async function handleDelete(id) {
    try {
      await foodAPI.deleteFood(id);
      setEntries(entries.filter((e) => e._id !== id));
    } catch (err) {
      setError("Couldn't delete this entry.");
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl text-ink mb-8">Food History</h1>

      {error && <div className="bg-clay/10 text-clay text-sm rounded-lg px-4 py-3 mb-6">{error}</div>}

      {loading ? (
        <p className="text-ink/50">Loading...</p>
      ) : entries.length === 0 ? (
        <p className="text-ink/50 text-sm">No food logged yet.</p>
      ) : (
        <div className="bg-white rounded-2xl border border-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink/5 text-ink/60 text-left">
              <tr>
                <th className="px-5 py-3 font-medium">Food</th>
                <th className="px-5 py-3 font-medium">Calories</th>
                <th className="px-5 py-3 font-medium">Protein</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {entries.map((e) => (
                <tr key={e._id}>
                  <td className="px-5 py-3 font-medium text-ink">{e.foodName}</td>
                  <td className="px-5 py-3 text-ink/70">{e.calories} kcal</td>
                  <td className="px-5 py-3 text-ink/70">{e.protein} g</td>
                  <td className="px-5 py-3 text-ink/70">
                    {new Date(e.datetime).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => handleDelete(e._id)}
                      className="text-clay text-xs font-medium hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
