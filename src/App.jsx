import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Reading from "./pages/reading";
import "./App.css";
function App() {
  return (
    <div>
       <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/reading/:id" element={<Reading />} />
    </Routes>
    </div>
  );
}

export default App;
