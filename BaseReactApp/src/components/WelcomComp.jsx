import React from "react";
import { useLocation } from "react-router-dom";

const WelcomComp = () => {
  const location = useLocation();
  const email = location.state?.email;
  return (
    <div>
      {email ? (
        <p>Welcome, {email}!</p>
      ) : (
        <p>Welcome! You are not signed in.</p>
      )}
    </div>
  );
};

export default WelcomComp;
