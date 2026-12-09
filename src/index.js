import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import TesMinatLandingPage from "./tes-minat-bakat/pages/TesMinatLandingPage";
import TesMinatQuizPage from "./tes-minat-bakat/pages/TesMinatQuizPage";
import TesMinatResultPage from "./tes-minat-bakat/pages/TesMinatResultPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/tes-minat-bakat" replace />} />
        <Route path="/tes-minat-bakat" element={<TesMinatLandingPage />} />
        <Route path="/tes-minat-bakat/test" element={<TesMinatQuizPage />} />
        <Route path="/tes-minat-bakat/result" element={<TesMinatResultPage />} />
        <Route path="*" element={<Navigate to="/tes-minat-bakat" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
