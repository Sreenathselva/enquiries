import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import axios from "axios";
import Database from "./components/Database";
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/checkAuth", {
        withCredentials: true,
      })
      .then((res) => setIsLoggedIn(res.data.loggedIn));
  }, []);

  if (isLoggedIn === null) return <p>Loading...</p>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setLoggedIn={setIsLoggedIn} />} />
        <Route
          path="/database"
          element={isLoggedIn ? <Database /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;