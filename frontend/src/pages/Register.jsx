import { useState } from "react";
import api from "../services/api";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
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
        "/api/auth/register",
        form
      );

      alert(res.data.message);

      setForm({
        name: "",
        email: "",
        password: "",
        role: "USER",
      });

    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <div className="container">
<h2>RBAC Authentication System</h2>

      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <br /><br />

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

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="USER">
            USER
          </option>

          <option value="ADMIN">
            ADMIN
          </option>
        </select>

        <br /><br />

        <button type="submit">
          Register
        </button>

        <br /><br />

        <a href="/login">
          Already Registered? Login Here
        </a>
      </form>
    </div>
  );
}

export default Register;