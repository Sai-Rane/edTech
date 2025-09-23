import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    // Store credentials in localStorage (note: avoid this in production for security reasons)
    localStorage.setItem("email", data.email);
    localStorage.setItem("fullname", data.fullname);
    localStorage.setItem("password", data.password);
    toast.success("Signup successful!");
    reset();
    // navigate("/login");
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
              pattern: {
                // letters with optional apostrophes/hyphens and spaces between words
                value: /^[A-Za-z][A-Za-z'\- ]*[A-Za-z]$/,
                message: "Use letters, spaces, apostrophes, or hyphens only",
              },
              validate: {
                twoWords: (v) =>
                  (v && v.trim().split(/\s+/).length >= 2) ||
                  "Please enter your first and last name",
                minWordLen: (v) => {
                  const parts = v.trim().split(/\s+/);
                  return (
                    parts.every((p) => p.replace(/['\-]/g, "").length >= 2) ||
                    "Each name should be at least 2 letters"
                  );
                },
              },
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
