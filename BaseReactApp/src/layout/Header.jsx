import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      Header
      <nav>
        <Link to="home">Home</Link> |<Link to="register">Register</Link> |
        <Link to="login">Login</Link> |<Link to="contact">Contact</Link> |
      </nav>
    </div>
  );
};

export default Header;
