import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    // Store credentials in localStorage (note: avoid this in production for security reasons)
    localStorage.setItem("email", data.email);
    localStorage.setItem("fullname", data.fullname);
    localStorage.setItem("password", data.password);
    console.log("Credentials saved to localStorage", data);
  };
  return (
    <div className="login-wrp">
      <h2 className="login-title">SignUp</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="login-form">
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? "true" : undefined}
            {...register("email", {
              required: "Email is required",
            })}
            // autoComplete="off"
          />
          {errors.email && <p className="error-text">{errors.email.message}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="fullname">Full Name</label>
          <input
            id="fullname"
            type="text"
            placeholder="Enter your full name"
            aria-invalid={errors.fullname ? "true" : undefined}
            {...register("fullname", {
              required: "Full Name is required",
            })}
            // autoComplete="off"
          />
          {errors.fullname && (
            <p className="error-text">{errors.fullname.message}</p>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            aria-invalid={errors.password ? "true" : undefined}
            {...register("password", {
              required: "Password is required",
            })}
            autoComplete="off"
          />
          {errors.password && (
            <p className="error-text">{errors.password.message}</p>
          )}
        </div>
        <button type="submit" className="login-btn">
          SignUp
        </button>
      </form>
      <div className="signup-cta">
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
};

export default Signup;
