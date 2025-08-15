import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { Config } from "../../Config/Config";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import "./User.css";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const baseUrl = Config.apiUrl;
  console.log("Base URL:", baseUrl);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    password: "",
    confirmPassword: "",
  });

  const fromChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await axios({
        method: "POST",
        url: `${baseUrl}/api/auth/register`,
        Headers: {
          "Content-Type": "application/json",
        },
        data: {
          ...formData,
        },
      });
      navigate("/login");
    } catch (error) {
      console.error("Error during registration:", error);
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
        <h4 className="text-center mb-4">Registration</h4>

        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaUser />
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Name"
            name="name"
            onChange={fromChangeHandler}
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaEnvelope />
          </span>
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            name="email"
            onChange={fromChangeHandler}
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaPhone />
          </span>
          <input
            type="tel"
            className="form-control"
            placeholder="Number"
            name="mobileNo"
            onChange={fromChangeHandler}
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaLock />
          </span>
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            name="password"
            onChange={fromChangeHandler}
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text">
            <FaLock />
          </span>
          <input
            type="password"
            className="form-control"
            placeholder="Confirm Password"
            name="confirmPassword"
            onChange={fromChangeHandler}
          />
        </div>
        <p className="text-center small">
          Already have an account?
          <Link to="/login" className="text-decoration-none">
            Sign In
          </Link>
        </p>
        <button
          className="btn btn-primary w-100"
          onClick={handleSubmit}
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
            "Submit"
          )}
        </button>
      </div>
    </div>
  );
}
