import { Routes, Route, Link } from "react-router-dom";
import DefaultLayout from "../components/layout/DefaultLayout";
import Login from "../components/Login";
import UserComp from "../components/UserComp";
import Home from "../components/Home";
import { UserDashboard } from "../components/UserDashboard";

const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<UserComp />} />
          <Route path="dashboard" element={<UserDashboard />} />
        </Route>
      </Routes>
    </>
  );
};

export default AppRouter;
