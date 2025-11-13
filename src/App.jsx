import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Dikter from "./pages/Dikter.jsx";
import DiktYear from "./pages/DiktYear.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dikter" element={<Dikter />} />
      <Route path="/dikter/:year" element={<DiktYear />} />
    </Routes>
  );
}
