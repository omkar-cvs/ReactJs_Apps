import { useState } from "react";
import { login } from "../services/userService";
import { useNavigate } from "react-router-dom";

const LoginComp = () => {
  const navigate = useNavigate();
  const USER_DATA_INITIAL = {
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

    const isValidUser = await login(formData);

    if (isValidUser) {
      localStorage.setItem("userEmail", formData.email);
      console.log("formData.email : ", formData.email);
      //navigate("/welcome");

      navigate("/welcome", { state: { email: formData.email } });
    }
    console.log("handleSubmit: ", isValidUser);
  };

  return (
    <>
      {/* <p>Welcome to Login</p> */}
      <form onSubmit={handleSubmit}>
        <label>Email ID : </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter you email id"
        />
        <br></br>
        <label>Enter Password : </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />
        <br></br>

        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default LoginComp;
