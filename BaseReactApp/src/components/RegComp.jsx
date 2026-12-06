import React, { useState } from "react";
import { registerUser } from "../services/userService";

const RegComp = () => {
  const USER_DATA_INITIAL = {
    name: "",
    email: "",
    password: "",
  };
  const [formData, setFormData] = useState(USER_DATA_INITIAL);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await registerUser(formData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Name : </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />
        <br></br>

        <label>Email : </label>
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email id"
        />
        <br></br>

        <label>Password : </label>
        <input
          type="text"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />
        <br></br>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegComp;
