import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ username: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username || !form.password || !form.phone) {
      setError("All fields are required!");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      setError("Phone number must be 10 digits!");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));
    navigate("/login"); // ✅ redirect to login after registration
  };

  return (
    <div>
      <h3>📝 Register</h3>
      {error && <p className="text-danger">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="username" placeholder="Username" onChange={handleChange} />
        <input className="form-control mb-2" type="password" name="password" placeholder="Password" onChange={handleChange} />
        <input className="form-control mb-2" name="phone" placeholder="Phone Number" onChange={handleChange} />
        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
}

export default Register;
