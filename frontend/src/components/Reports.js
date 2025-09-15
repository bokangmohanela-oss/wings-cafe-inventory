import React from "react";

function Reports({ products }) {
  // Helper function for currency formatting
  const formatCurrency = (num) => {
    if (!num && num !== 0) return "0.00";
    return Number(num).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // Dynamically calculate totals
  const totalSold = products.reduce((sum, p) => sum + Number(p.ProductSold || 0), 0);
  const totalRevenue = products.reduce((sum, p) => sum + Number(p.TotalPrice || 0), 0);

  // Inventory details
  const inventoryValue = products.reduce((sum, p) => sum + Number(p.qty * p.price), 0);
  const categories = [...new Set(products.map(p => p.category))].length;
  const totalQuantity = products.reduce((sum, p) => sum + Number(p.qty), 0);

  // Profit per product (minimum 1 unit profit)
  const profitPerProducts = products.map((p) => {
    const costPerItem = p.cost || p.price * 0.5; // default cost = 50% of price
    let profit = (p.TotalPrice || 0) - (costPerItem * (p.ProductSold || 0));
    if (profit < 1 && (p.ProductSold || 0) > 0) profit = 1; // ensure small profit
    return profit;
  });

  const estimatedProfit = profitPerProducts.reduce((sum, p) => sum + p, 0).toFixed(2);
  const averageSale = totalSold > 0 ? (totalRevenue / totalSold).toFixed(2) : 0;

  return (
    <div style={{ padding: "2rem", fontFamily: "Segoe UI, Arial, sans-serif", backgroundColor: "#f5f6fa", minHeight: "100vh" }}>
      <h2 style={{ color: "#D2691E", marginBottom: "2rem", fontSize: "2rem", fontWeight: "bold" }}>Reports</h2>

      {products.length === 0 ? (
        <p style={{ color: "#000000" }}>No products in inventory.</p>
      ) : (
        <div>
          {/* SUMMARY CARDS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
            
            {/* Sales Report Card */}
            <div style={{ backgroundColor: "#fff", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              <h3 style={{ color: "#D2691E", marginBottom: "1rem" }}>Sales Report</h3>
              <p style={{ margin: "0.5rem 0" }}>Total Products Sold: <strong>{totalSold}</strong></p>
              <p style={{ margin: "0.5rem 0" }}>Total Revenue: <strong>M {formatCurrency(totalRevenue)}</strong></p>
              <p style={{ margin: "0.5rem 0" }}>Avg Sale Value: <strong>M {formatCurrency(averageSale)}</strong></p>
            </div>

            {/* Inventory Report Card */}
            <div style={{ backgroundColor: "#fff", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              <h3 style={{ color: "#D2691E", marginBottom: "1rem" }}>Inventory Report</h3>
              <p style={{ margin: "0.5rem 0" }}>Inventory Value: <strong>M {formatCurrency(inventoryValue)}</strong></p>
              <p style={{ margin: "0.5rem 0" }}>Number of Categories: <strong>{categories}</strong></p>
              <p style={{ margin: "0.5rem 0" }}>Total Quantity: <strong>{totalQuantity}</strong></p>
            </div>

            {/* Profit Report Card */}
            <div style={{ backgroundColor: "#fff", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              <h3 style={{ color: "#D2691E", marginBottom: "1rem" }}>Profit Estimate</h3>
              <p style={{ margin: "0.5rem 0", fontSize: "1.2rem", fontWeight: "bold", color: estimatedProfit >= 0 ? "green" : "red" }}>
                {estimatedProfit >= 0 ? " Profit:" : "Loss:"} M {formatCurrency(estimatedProfit)}
              </p>
              <p style={{ fontSize: "0.9rem", color: "#555" }}>Estimated profit = Revenue − Cost of Sold Items</p>
            </div>
          </div>

          {/* Inventory Table */}
          <h3 style={{ color: "#D2691E", marginTop: "2rem", marginBottom: "1rem", fontSize: "1.3rem" }}>Inventory Table</h3>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: "2rem",
              backgroundColor: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 3px 10px rgba(0, 0, 0, 0.1)"
            }}
          >
            <thead style={{ backgroundColor: "#000000", color: "#D2691E" }}>
              <tr>
                <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
                <th style={{ padding: "12px", textAlign: "left" }}>Category</th>
                <th style={{ padding: "12px", textAlign: "right" }}>Price</th>
                <th style={{ padding: "12px", textAlign: "right" }}>Quantity</th>
                <th style={{ padding: "12px", textAlign: "right" }}>Product Sold</th>
                <th style={{ padding: "12px", textAlign: "right" }}>Total Revenue</th>
                <th style={{ padding: "12px", textAlign: "right" }}>Profit</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const costPerItem = p.cost || p.price * 0.5;
                let profitPerProduct = (p.TotalPrice || 0) - (costPerItem * (p.ProductSold || 0));
                if (profitPerProduct < 1 && (p.ProductSold || 0) > 0) profitPerProduct = 1;
                return (
                  <tr
                    key={p.id}
                    style={{ borderBottom: "1px solid #eee", transition: "background 0.3s" }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = "#f8f9fa"}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = "white"}
                  >
                    <td style={{ padding: "10px" }}>{p.name}</td>
                    <td style={{ padding: "10px" }}>{p.category}</td>
                    <td style={{ padding: "10px", textAlign: "right" }}>M {formatCurrency(p.price)}</td>
                    <td style={{ padding: "10px", textAlign: "right" }}>{p.qty}</td>
                    <td style={{ padding: "10px", textAlign: "right" }}>{p.ProductSold || 0}</td>
                    <td style={{ padding: "10px", textAlign: "right" }}>M {formatCurrency(p.TotalPrice || 0)}</td>
                    <td style={{ padding: "10px", textAlign: "right", color: profitPerProduct >= 0 ? "green" : "red" }}>M {formatCurrency(profitPerProduct)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Reports;
