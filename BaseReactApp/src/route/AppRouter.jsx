import { Route, Routes } from "react-router-dom";
import DefaultLayout from "../layout/DefaultLayout ";
import { Contact } from "../layout/Contact";
import Home from "../layout/Home";
import RegComp from "../components/RegComp";
import LoginComp from "../components/LoginComp";
import WelcomeComp from "../components/WelcomeComp";

const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route path="home" element={<Home />}></Route>
          <Route path="contact" element={<Contact />}></Route>
          <Route path="register" element={<RegComp />}></Route>
          <Route path="login" element={<LoginComp />}></Route>
          <Route path="welcome" element={<WelcomeComp />}></Route>
        </Route>
      </Routes>
    </>
  );
};

export default AppRouter;
