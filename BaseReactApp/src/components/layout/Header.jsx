import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <li>
        <NavLink to="/">Home</NavLink> |
        <NavLink to="/register">Register</NavLink> |
        <NavLink to="/login">Login</NavLink>
      </li>
    </div>
  );
};

export default Header;
