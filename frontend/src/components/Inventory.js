import React, { useState } from "react";

function Inventory({ products }) {
  const [stock, setStock] = useState(products || []);

  const handleChange = (id, value) => {
    setStock(stock.map(item => 
      item.id === id ? { ...item, qty: Number(value) } : item
    ));
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", backgroundColor: "#f5f5f5" }}>
      <h2 style={{ marginBottom: "1rem", color: "#333" }}>Inventory</h2>
      {stock.length === 0 ? (
        <p style={{ color: "#777", fontStyle: "italic" }}>No products in inventory.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "#ffffff",
            borderRadius: "8px",
            boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          <thead style={{ backgroundColor: "#000", color: "#D2691E" }}>
            <tr>
              <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Category</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Price</th>
              <th style={{ padding: "12px", textAlign: "left" }}>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {stock.map(item => (
              <tr
                key={item.id}
                style={{
                  borderBottom: "1px solid #eee",
                  transition: "background 0.3s",
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#f9f9f9"}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = "white"}
              >
                <td style={{ padding: "10px" }}>{item.name}</td>
                <td style={{ padding: "10px" }}>{item.category}</td>
                <td style={{ padding: "10px" }}>{item.price}</td>
                <td style={{ padding: "10px" }}>
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) => handleChange(item.id, e.target.value)}
                    style={{
                      width: "60px",
                      padding: "5px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      textAlign: "center",
                      outline: "none",
                      transition: "border 0.3s",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#007bff"}
                    onBlur={(e) => e.target.style.borderColor = "#ccc"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Inventory;
