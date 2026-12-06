import "./App.css";

import { Routes, Route, Navigate } from "react-router-dom";

import AuthFlowPage from "./pages/AuthFlow";
import VerificationPage from "./pages/Verification";

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/login" element={<AuthFlowPage />} />
        <Route path="/verification" element={<VerificationPage />} />
        <Route path="*" element={<Navigate to={"/login"} />} />
      </Routes>
    </div>
  );
}

export default App;
