import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import AuthSuccess from "./pages/AuthSuccess/AuthSuccess";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/auth-success" element={<AuthSuccess />} />
      <Route path="/dashboard" element={<h1>Welcome to Dashboard 🎉</h1>} />
    </Routes>
  );
}

export default App;
