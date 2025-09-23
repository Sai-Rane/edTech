import React from "react";
import ClassIq from "../../assets/images/classiq.png";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="nav-wrp">
      <div className="nav-left-wrp">
        <img src={ClassIq} alt="classiq" />
        <Link to="/" className="crs-link">
          <h2>ClassIQ</h2>
        </Link>
        <Link to="/courses" className="crs-link">
          <h4 style={{ color: "#3E3E3E", fontWeight: "500", fontSize: "1rem" }}>
            Courses
          </h4>
        </Link>
      </div>
      <div className="nav-rgt-wrp">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/signup">
          <button>SignUp</button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
