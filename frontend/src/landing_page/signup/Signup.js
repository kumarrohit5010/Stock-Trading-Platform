import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "../Auth.css";
import API_BASE_URL, { DASHBOARD_URL } from "../../config";

const initialFormValues = {
  firstName: "",
  lastName: "",
  age: "",
  gender: "",
  email: "",
  password: "",
};

const Signup = () => {
  const [formValues, setFormValues] = useState(initialFormValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { firstName, lastName, age, gender, email, password } = formValues;

  const handleOnChange = (event) => {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const createAccount = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/signup`,
        {
          firstName,
          lastName,
          age,
          gender,
          email,
          password,
        },
        { withCredentials: true }
      );

      if (!data.success) {
        toast.error(data.message || "Signup failed", {
          position: "bottom-left",
        });
        return;
      }

      toast.success(data.message || "Signup completed successfully", {
        position: "bottom-right",
      });
      setFormValues(initialFormValues);
      setTimeout(() => {
        window.location.assign(DASHBOARD_URL);
      }, 1000);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to sign up right now",
        { position: "bottom-left" }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-large">
        <h2 className="auth-title">Create your account</h2>

        <form onSubmit={createAccount} className="auth-form">
          <div className="auth-field">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={firstName}
              placeholder="Enter your first name"
              autoComplete="given-name"
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={lastName}
              placeholder="Enter your last name"
              autoComplete="family-name"
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={age}
              min="13"
              max="120"
              placeholder="Enter your age"
              inputMode="numeric"
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={gender}
              onChange={handleOnChange}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              autoComplete="email"
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              placeholder="Create a password"
              autoComplete="new-password"
              minLength="6"
              onChange={handleOnChange}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </button>

          <span className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Signup;
