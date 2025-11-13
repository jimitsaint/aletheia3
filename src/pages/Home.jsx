import JimiLayout from "../components/JimiLayout.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <JimiLayout title="Aletheia">
      <p className="mb-6">
        Välkommen till Aletheia – den digitala portalen för Jimi T Saint.
      </p>
      <ul className="space-y-2">
        <li>
          <Link to="/dikter" className="underline">
            Gå till Dikter
          </Link>
        </li>
      </ul>
    </JimiLayout>
  );
}
