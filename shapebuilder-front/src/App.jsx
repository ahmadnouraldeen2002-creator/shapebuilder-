import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ConstructionDetailPage from "./pages/ConstructionDetailPage";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/constructions/:id" element={<ConstructionDetailPage />} />
      </Routes>
    </div>
  );
}

export default App;