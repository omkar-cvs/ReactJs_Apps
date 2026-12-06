import React from "react";

import { Routes, Route } from "react-router-dom";
import DefautlLayout from "../layouts/DefautlLayout";
import RegComp from "../components/RegComp";
import LoginComp from "../components/LoginComp";
import WelcomComp from "../components/WelcomComp";
import Home from "../components/Home";

const AppRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<DefautlLayout />}>
          <Route path="/login" element={<LoginComp />} />
          <Route path="/register" element={<RegComp />} />
          <Route path="/welcome" element={<WelcomComp />} />

          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<WelcomComp />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AppRouter;
