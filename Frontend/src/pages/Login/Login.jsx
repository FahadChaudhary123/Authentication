import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import { FaGithub, FaFacebookF, FaMicrosoft } from "react-icons/fa";
import SocialButton from "../../components/SocialButton";
import "./Login.css";

function Login() {
  const backend = import.meta.env.VITE_API_URL;

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Sign in to Your Account</h2>
        <p>Choose one of the following login methods:</p>

        {/* Google Login */}
        <div className="google-login">
          <GoogleLogin
            onSuccess={async (res) => {
              try {
                const response = await fetch(`${backend}/auth/google`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ token: res.credential }),
                });

                const data = await response.json();
                window.location.href = `/auth-success?token=${data.token}`;
              } catch (err) {
                console.error("Google login failed", err);
              }
            }}
            onError={() => console.log("Google Login Failed")}
          />
        </div>

        {/* Other social buttons */}
        <SocialButton
          icon={<FaGithub />}
          label="Login with GitHub"
          className="github-btn"
          onClick={() => (window.location.href = `${backend}/auth/github`)}
        />

        <SocialButton
          icon={<FaFacebookF />}
          label="Login with Facebook"
          className="facebook-btn"
          onClick={() => (window.location.href = `${backend}/auth/facebook`)}
        />

        <SocialButton
          icon={<FaMicrosoft />}
          label="Login with Microsoft"
          className="microsoft-btn"
          onClick={() => (window.location.href = `${backend}/auth/microsoft`)}
        />
      </div>
    </div>
  );
}

export default Login;
