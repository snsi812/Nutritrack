import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-6 py-24 text-center">
      <h1 className="font-display text-5xl leading-tight text-ink mb-4">
        Know exactly what you're <span className="text-moss">fueling</span> with.
      </h1>
      <p className="text-ink/70 text-lg mb-10 max-w-xl mx-auto">
        NutriTrack helps you set a real calorie target, log meals in seconds,
        and see your progress without the clutter.
      </p>
      <Link
        to={user ? "/dashboard" : "/register"}
        className="inline-block bg-moss text-cream font-medium px-8 py-3 rounded-full hover:bg-moss/90 transition-colors"
      >
        {user ? "Go to Dashboard" : "Get started free"}
      </Link>
    </div>
  );
}
