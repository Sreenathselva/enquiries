import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ setLoggedIn }) {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/api/login",
        { password },
        { withCredentials: true }
      );
      
      console.log("Response:", res.data);
      
      if (res.data.status === "success") {
        setLoggedIn(true);
        navigate("/dashboard");
      } else {
        alert("Wrong password");
      }
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold color-white">Enter Password</h2>
      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="border-2 border-gray-300 rounded-md p-2" onClick={handleLogin}>Login</button>
    </div>
  );
}