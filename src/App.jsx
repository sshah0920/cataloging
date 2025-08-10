import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ViewerPage from "./components/ViewerPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root "/" to "/view" since LandingPage removed */}
        <Route path="/" element={<Navigate to="/view" replace />} />
        <Route path="/view" element={<ViewerPage />} />
      </Routes>
    </Router>
  );
}

export default App;
