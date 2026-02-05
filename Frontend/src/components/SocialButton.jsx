import React from "react";

const SocialButton = ({ icon, label, className, onClick }) => {
  return (
    <button className={`social-btn ${className}`} onClick={onClick}>
      {icon && <span className="icon">{icon}</span>}
      {label}
    </button>
  );
};

export default SocialButton;
