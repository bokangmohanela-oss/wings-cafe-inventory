import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Inventory from "./components/Inventory";
import Sales from "./components/Sales";
import Reports from "./components/Reports";
import "./App.css";

function App() {
  // Load products from localStorage if available
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  // Save products to localStorage whenever products state changes
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Add sales state to track all sales for dashboard
  const [sales, setSales] = useState([]);

  return (
    <Router>
      <Navbar />

      {/* Navigation Links */}
      <nav
        style={{
          padding: "1rem",
          background: "#f0f0f0",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {["Dashboard", "Products", "Inventory", "Sales", "Reports"].map((link) => (
          <Link
            key={link}
            to={link === "Dashboard" ? "/" : `/${link.toLowerCase()}`}
            style={{
              textDecoration: "none",
              color: "#D2691E",
              fontWeight: "bold",
              fontSize: "1.1rem",
              transition: "color 0.3s, transform 0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.color = "#FF4500";
              e.target.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "#D2691E";
              e.target.style.transform = "scale(1)";
            }}
          >
            {link}
          </Link>
        ))}
      </nav>

      <div style={{ padding: "1rem", paddingBottom: "4rem" }}>
        <Routes>
          {/* Dashboard receives products and sales */}
          <Route
            path="/"
            element={<Dashboard products={products} sales={sales} />}
          />
          <Route
            path="/products"
            element={<Products products={products} setProducts={setProducts} />}
          />
          <Route
            path="/inventory"
            element={<Inventory products={products} setProducts={setProducts} />}
          />
          <Route
            path="/sales"
            element={<Sales products={products} setProducts={setProducts} sales={sales} setSales={setSales} />}
          />
          <Route
            path="/reports"
            element={<Reports products={products} />}
          />
        </Routes>
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "1rem",
          background: "#D2691E",
          color: "black",
          width: "100%",
          boxShadow: "0 -2px 6px rgba(0,0,0,0.2)",
        }}
      >
        &copy; {new Date().getFullYear()} Wings Cafe Inventory. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;
