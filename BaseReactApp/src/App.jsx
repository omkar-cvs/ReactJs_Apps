import { useState } from "react";

import "./App.css";
import RegComp from "./components/RegComp";
import LoginComp from "./components/LoginComp";
import { BrowserRouter } from "react-router-dom";
import DefaultLayout from "./layout/DefaultLayout ";
import AppRouter from "./route/AppRouter";

function App() {
  return (
    <>
      <h2>Welcome to React App </h2>
      {/* <RegComp></RegComp>
      <LoginComp></LoginComp> */}
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </>
  );
}

export default App;
