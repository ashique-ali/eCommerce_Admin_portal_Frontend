import React from "react";
import { Config } from "../../Config/Config";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const baseUrl = Config.apiUrl;
  console.log("Base URL:", baseUrl);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const loginHandle = (e) => {
    const { name, value } = e.target;
    setLoginData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const onSubmitButton = async () => {
    setLoading(true);
    try {
      const { data } = await axios({
        method: "POST",
        url: `${baseUrl}/api/auth/login`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          ...loginData,
        },
      });
      navigate("/admin");
    } catch (error) {
      console.error("Error during login:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center bg-light">
      <div
        className="card p-4 shadow-sm"
        style={{ width: "450px", margin: "0 auto" }}
      >
        <h4 className="text-center mb-4">Login</h4>
        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaEnvelope />
          </span>
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            name="email"
            onChange={loginHandle}
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaLock />
          </span>
          <input
            type="tel"
            className="form-control"
            placeholder="Password"
            name="password"
            onChange={loginHandle}
          />
        </div>
        <p className="text-center small">
          Don't have an account?
          <Link to="/" className="text-decoration-none">
            {" "}
            Sign Up{" "}
          </Link>
        </p>
        <button
          className="btn btn-primary w-100"
          onClick={onSubmitButton}
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Loading...
            </>
          ) : (
            "Login"
          )}
        </button>
      </div>
    </div>
  );
}
