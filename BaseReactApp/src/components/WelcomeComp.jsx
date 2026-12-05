import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const WelcomeComp = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || localStorage.getItem("userEmail");

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div>
      {email ? (
        <>
          <p>Welcome, {email}!</p>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <p>Welcome! You are not signed in.</p>
          <button type="button" onClick={() => navigate("/login")}>
            Go to Login
          </button>
        </>
      )}
    </div>
  );
};

export default WelcomeComp;
