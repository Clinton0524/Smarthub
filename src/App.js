import React, { useState,useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Hero from "./Components/Hero";
import ProductList from "./Components/ProductList";
import ContactForm from "./Components/ContactForm";
import Footer from "./Components/Footer";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <Router>
      <div className={darkMode ? "app dark" : "app"}>
        <Header toggleTheme={() => setDarkMode(!darkMode)} />

        {/* ✅ Main wrapper */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/contact" element={<ContactForm />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
