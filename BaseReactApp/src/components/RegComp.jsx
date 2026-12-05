import { useState } from "react";
import { saveUser } from "../services/userService";

const RegComp = () => {
  const USER_DATA_INITIAL = {
    name: "Omkar",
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

    const result = await saveUser(formData);
  };

  return (
    <>
      {/* <p>Welcome</p>
      <p>Welcome</p> */}

      <form onSubmit={handleSubmit}>
        <label>Name: </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
        />
        <br />
        <label>Email: </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        <br />
        <label>Password: </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter password"
        />
        <br />

        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default RegComp;
