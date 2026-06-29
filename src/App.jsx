import React from "react";
import {Route, BrowserRouter as Router,Routes } from "react-router-dom";
import { Home, About, Contact, Projects } from "./pages";
import NavBar from "./components/NavBar";
const App = () => {
  return (
    <main className="bg-slate-300/20 h-full">
      <Router>
        <NavBar />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<Projects />} />
        </Routes>
      </Router>
    </main>
  );
};

export default App;