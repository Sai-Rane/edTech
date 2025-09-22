import React from "react";
import ClassIq from "../../assets/images/classiq.png";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="nav-wrp">
      <div className="nav-left-wrp">
        <img src={ClassIq} alt="classiq" />
        <h2>ClassIQ</h2>
        <h4>Courses</h4>
      </div>
      <div className="nav-rgt-wrp">
        <button>Login</button>
        <button>SignUp</button>
      </div>
    </div>
  );
};

export default Navbar;
