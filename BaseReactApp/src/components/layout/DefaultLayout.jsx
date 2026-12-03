import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const DefaultLayout = () => {
  return (
    <>
      {/* <p>Welcome to default layout</p> */}

      <Header />

      <Outlet />

      <Footer />
    </>
  );
};

export default DefaultLayout;
