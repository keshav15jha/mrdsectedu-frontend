import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ExamSelect from "./pages/ExamSelect";
import Question from "./pages/Question";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App(){
  return (
    <div className="app">
      <header className="header">
        <div className="logo">MRDSECTEdu</div>
        <nav>
          <Link to="/">Home</Link> | <Link to="/select">Start Practice</Link> | <Link to="/login">Login</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/select" element={<ExamSelect/>} />
          <Route path="/question/:id" element={<Question/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
        </Routes>
      </main>

      <footer className="footer">© MRDSECTEdu</footer>
    </div>
  )
}
