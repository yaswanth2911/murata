import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import formatDate from "../utils/formatDate";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [createdAt, setCreatedAt] = useState(new Date());
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 3) {
      newErrors.name =
        "Name should have minimum 3 characters";
    } else if (!/^[A-Za-z ]+$/.test(name)) {
      newErrors.name =
        "Only alphabets and spaces allowed";
    }

    if (!mobile.trim()) {
      newErrors.mobile =
        "Mobile number is required";
    } else if (!/^\d{10}$/.test(mobile)) {
      newErrors.mobile =
        "Mobile number must be exactly 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!validateForm()) return;

    const user = {
      name: name.trim(),
      mobile,
      timestamp: createdAt.toISOString(),
    };

    localStorage.setItem("user", JSON.stringify(user));
    navigate("/home");
  };

  return (
    <div className="login-container">
      <form
        className="login-form"
        onSubmit={handleSubmit}
      >
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={e =>
            setName(e.target.value)
          }
        />

        {errors.name && (
          <p className="error">
            {errors.name}
          </p>
        )}

        <input
          type="text"
          maxLength="10"
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={e =>
            setMobile(
              e.target.value.replace(
                /\D/g,
                ""
              )
            )
          }
        />

        {errors.mobile && (
          <p className="error">
            {errors.mobile}
          </p>
        )}

        <label className="form-label">Created Timestamp</label>
        <input
          type="text"
          readOnly
          value={formatDate(createdAt)}
          className="readonly-input"
        />

        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;