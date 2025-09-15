import React, { useState, useEffect } from "react";

function Dashboard({ products = [], sales = [] }) {
  const [totalProducts, setTotalProducts] = useState(0);
  const [inventoryValue, setInventoryValue] = useState(0);
  const [totalSales, setTotalSales] = useState(0);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  const calculateTotals = () => {
    setTotalProducts(products.length);

    setInventoryValue(
      products.reduce((acc, item) => acc + Number(item.price) * Number(item.qty), 0)
    );

    setTotalSales(
      sales.reduce((acc, item) => acc + Number(item.amount), 0)
    );

    // Track products with qty less than 5
    setLowStockProducts(products.filter((item) => Number(item.qty) < 5));
  };

  useEffect(() => {
    calculateTotals();
  }, [products, sales]);

  return (
    <section style={{ padding: "1.5rem", background: "transparent" }}>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "0.5rem", color:"#000000" }}>Dashboard</h2>
      <p style={{ marginBottom: "1.5rem" }}>
        <strong>
          <span style={{ color: "#D2691E" }}>
            
          </span>
          WELCOME TO WINGS CAFE INVENTORY SYSTEM. MANAGE COOKED FOOD, SNACKS, FRUITS, AND DRINKS ALL IN ONE PLACE.
        </strong>
      </p>

      {/* Totals */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem"
        }}
      >
        <div
          style={{
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Total Products</h3>
          <p style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{totalProducts}</p>
          <p>Number of products in inventory.</p>
        </div>

        <div
          style={{
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Total Inventory Value</h3>
          <p style={{ fontSize: "2rem", margin: "0.5rem 0" }}>
            {`M${inventoryValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </p>
          <p>Total value of all products in stock.</p>
        </div>

        <div
          style={{
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Total Sales</h3>
          <p style={{ fontSize: "2rem", margin: "0.5rem 0" }}>
            {`M${totalSales.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </p>
          <p>Total revenue from all sales.</p>
        </div>

        {/* Low Stock Alert */}
        <div
          style={{
            background: lowStockProducts.length > 0 ? "#ffe6e6" : "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Low Stock Alert</h3>
          <p style={{ fontSize: "2rem", margin: "0.5rem 0", color: lowStockProducts.length > 0 ? "red" : "green" }}>
            {lowStockProducts.length}
          </p>
          <p>
            {lowStockProducts.length > 0 ? "Products running low!" : "All stock levels are okay."}
          </p>
          {lowStockProducts.length > 0 && (
            <ul style={{ marginTop: "0.5rem", color: "red" }}>
              {lowStockProducts.map((p) => (
                <li key={p.id}>{p.name} (Qty: {p.qty})</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
        }}
      >
        {/* Cooked Food */}
        <div
          style={{
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Cooked Food</h3>
          <img
            src="/cookedd.jpg"
            alt="Cooked Food"
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              margin: "0.5rem 0",
            }}
          />
          <p></p>
        </div>

        {/* Snacks */}
        <div
          style={{
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Snacks</h3>
          <img
            src="/snackk.jpeg"
            alt="Snacks"
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              margin: "0.5rem 0",
            }}
          />
          <p></p>
        </div>

        {/* Fruits */}
        <div
          style={{
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Fruits</h3>
          <img
            src="/fruitss.jpeg"
            alt="Fruits"
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              margin: "0.5rem 0",
            }}
          />
          <p></p>
        </div>

        {/* Drinks */}
        <div
          style={{
            background: "#f9f9f9",
            padding: "1rem",
            borderRadius: "10px",
            textAlign: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Drinks</h3>
          <img
            src="/drinkss.jpeg"
            alt="Drinks"
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              margin: "0.5rem 0",
            }}
          />
          <p></p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
