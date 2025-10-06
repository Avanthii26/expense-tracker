import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsAuthenticated }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      setError("No user found! Please register first.");
      return;
    }

    if (user.username === form.username && user.password === form.password) {
      setIsAuthenticated(true);
      navigate("/tracker"); 
    } else {
      setError("Invalid credentials!");
    }
  };

  return (
    <div>
      <h3>🔑 Login</h3>
      {error && <p className="text-danger">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="username" placeholder="Username" onChange={handleChange} />
        <input className="form-control mb-2" type="password" name="password" placeholder="Password" onChange={handleChange} />
        <button className="btn btn-warning w-100">Login</button>
      </form>
    </div>
  );
}

export default Login;
