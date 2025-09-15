import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        background: "#000",
        padding: "1rem",
        color: "white",
        display: "flex",
        alignItems: "center",
      }}
    >
      <h1 style={{ flex: 1, color: "#D2691E"  }}>Wings Cafe Inventory</h1>

      {/* Display log image from public folder */}
      <div>
        <img
          src="/logg.jpg" // No import needed
          alt="Log"
          style={{ width: "80px", height: "80px", objectFit: "contain" }}
        />
      </div>
    </nav>
  );
}

export default Navbar;
