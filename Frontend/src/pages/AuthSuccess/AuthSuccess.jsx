import React from "react";
import { useLocation } from "react-router-dom";

function AuthSuccess() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const token = params.get("token");

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Login Successful 🎉</h1>
      
      
    </div>
  );
}

export default AuthSuccess;
