import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import SpeciesList from "./components/SpeciesList";
import AddSpecies from "./components/AddSpecies";
import "./App.css";
import Login from "./components/Login";

function App() {

  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    setToken(savedToken);
  }, []);

  return (
    <Router>
      {/* Routes */}
      <Routes>

        {/* Public Route */}
        <Route path = "/login" element = {!token ? <Login setToken = {setToken} /> : <Navigate to = "/" />} />

        {/* Protected Routes */}
        <Route path = "/" element = {token ? <SpeciesList /> : <Navigate to = "/login" />} />

        <Route path = "/add" element = {token ? <AddSpecies /> : <Navigate to = "/login" />} />

        {/* Fallback */}
        <Route path = "*" element = {<Navigate to = "/" />} />
      </Routes>
    </Router>
  );
}

export default App;