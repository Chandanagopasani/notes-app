import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Notes from "./Notes";

function App() {
  const isLoggedIn = localStorage.getItem("loggedIn");

  return (
    <Router>
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/notes" /> : <Login />} />
        <Route path="/notes" element={isLoggedIn ? <Notes /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
export default App