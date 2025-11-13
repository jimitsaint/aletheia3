import { Link } from "react-router-dom";
import JimiLayout from "../components/JimiLayout.jsx";

const YEARS = [2025];

export default function Dikter() {
  return (
    <JimiLayout title="Dikter">
      <div className="space-y-4">
        {YEARS.map((year) => (
          <Link
            key={year}
            to={`/dikter/${year}`}
            className="block text-2xl font-semibold hover:underline"
          >
            {year}
          </Link>
        ))}
      </div>
    </JimiLayout>
  );
}
