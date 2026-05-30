import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
<h1>RBAC Authentication System</h1>
function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "/api/auth/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        res.data.role
      );

      localStorage.setItem(
        "name",
        res.data.name
      );

      navigate("/dashboard");

    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <div className="container">
<h2>RBAC Authentication System</h2>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

        <br /><br />

        <a href="/register">
          New User? Register Here
        </a>
      </form>
    </div>
  );
}

export default Login;