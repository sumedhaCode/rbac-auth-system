import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchContent = async () => {
      try {
        let endpoint = "/api/user";

        if (role === "ADMIN") {
          endpoint = "/api/admin";
        }

        const res = await api.get(endpoint, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMessage(res.data.message);
      } catch (error) {
        setMessage("Access Denied");
      }
    };

    fetchContent();
  }, [role, token]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <h2>Welcome {name}</h2>

      <h3>Role: {role}</h3>

      <hr />

      <div className="card">
        <h3>Protected Content</h3>
        <p>{message}</p>
      </div>

      <br />

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;