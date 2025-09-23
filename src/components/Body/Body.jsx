import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../Footer/Footer";
import Home from "../Home/Home";

const Body = () => {
  const location = useLocation();
  const hideFooter = ["/login", "/signup"].includes(location.pathname);
  return (
    <div>
      <Navbar />
      {location.pathname === "/" && <Home />}
      <Outlet />
      {!hideFooter && <Footer />}
    </div>
  );
};

export default Body;
