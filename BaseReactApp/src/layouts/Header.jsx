import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <nav>
        <Link to="/home"> Home </Link> | <Link to="/login">Login</Link> |
        <Link to="/register">Register</Link> |
        <Link to="/contact">Contact Us</Link>
      </nav>
    </div>
  );
};

export default Header;
