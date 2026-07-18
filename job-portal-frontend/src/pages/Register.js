import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    userName: "",
    email: "",
    password: "",
    role: ""
  });

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", user);

      alert("Registered Successfully!");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Registration Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>

        <input
          placeholder="Enter Name"
          onChange={(e) =>
            setUser({ ...user, userName: e.target.value })
          }
        />

        <input
          placeholder="Enter Email"
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <select
          onChange={(e) =>
            setUser({ ...user, role: e.target.value })
          }
        >
          <option value="">Select Role</option>
          <option value="USER">USER</option>
          <option value="RECRUITER">RECRUITER</option>
        </select>

        <button onClick={handleRegister}>Register</button>

        <p
          className="auth-link"
          onClick={() => navigate("/")}
        >
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

export default Register;