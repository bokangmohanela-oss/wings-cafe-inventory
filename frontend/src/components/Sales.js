import React, { useState } from "react";

function Sales({ products, setProducts, sales, setSales }) {
  const [activeCategory, setActiveCategory] = useState("");
  const [selectedProducts, setSelectedProducts] = useState({});

  const categories = [
    { name: "Cooked Food", color: "#964B00", aliases: ["cooked food", "cooked", "meals", "meal", "cookedfood"] },
    { name: "Snacks", color: "#B87333", aliases: ["snacks", "snack", "sweets", "biscuits"] },
    { name: "Fruits", color: "#A0522D", aliases: ["fruits", "fruit", "produce"] },
    { name: "Drinks", color: "#9F8170", aliases: ["drinks", "drink", "beverages", "beverage", "juice", "coffee", "soda"] },
  ];

  const handleQuantityChange = (e, productId) => {
    const qty = e.target.value;
    setSelectedProducts({ ...selectedProducts, [productId]: qty });
  };

  const sellProducts = () => {
    const productsToSell = Object.keys(selectedProducts).filter(
      (id) => selectedProducts[id] && Number(selectedProducts[id]) > 0
    );

    if (productsToSell.length === 0) {
      alert("Select at least one product with quantity greater than 0");
      return;
    }

    const currentDate = new Date();
    let updatedProducts = [...products];
    let newSales = [...sales];

    for (let id of productsToSell) {
      const product = products.find((p) => p.id === Number(id));
      if (!product) continue;
      const qty = Number(selectedProducts[id]);

      if (qty > product.qty) {
        alert(`Not enough stock for ${product.name}`);
        continue;
      }

      const saleAmount = qty * Number(product.price);

      updatedProducts = updatedProducts.map((p) =>
        p.id === product.id
          ? {
              ...p,
              qty: Number(p.qty) - qty,
              ProductSold: (Number(p.ProductSold) || 0) + qty,
              TotalPrice: (Number(p.TotalPrice) || 0) + saleAmount,
            }
          : p
      );

      newSales.push({
        amount: saleAmount,
        productId: product.id,
        quantity: qty,
        date: currentDate,
      });
    }

    setProducts(updatedProducts);
    setSales(newSales);
    setSelectedProducts({});
    alert("Selected products sold successfully!");
  };

  const getActiveAliases = (categoryName) => {
    const cat = categories.find((c) => c.name === categoryName);
    return cat ? cat.aliases.map((a) => a.toLowerCase().trim()) : [];
  };

  const filteredProducts = activeCategory
    ? products.filter((p) => {
        if (!p || p.category == null) return false;
        const pcat = String(p.category).toLowerCase().trim();
        const aliases = getActiveAliases(activeCategory);

        return aliases.some(
          (alias) => pcat === alias || pcat.includes(alias) || alias.includes(pcat)
        );
      })
    : [];

  return (
    <div
      className="flex flex-col flex-1"
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        minHeight: "calc(100vh - 60px)",
      }}
    >
      <h2 style={{ color: "#000000", marginBottom: "1rem" }}>Sales</h2>

      {/* Category Cards */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <div
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            style={{
              cursor: "pointer",
              backgroundColor: cat.color,
              color: "#fff",
              padding: "1.5rem",
              borderRadius: "10px",
              flex: "1 1 200px",
              textAlign: "center",
              boxShadow:
                activeCategory === cat.name
                  ? "0 6px 12px rgba(0,0,0,0.2)"
                  : "0 2px 5px rgba(0,0,0,0.1)",
              transform: activeCategory === cat.name ? "translateY(-3px)" : "none",
              transition: "all 0.15s",
            }}
          >
            <h3 style={{ margin: 0 }}>{cat.name}</h3>
          </div>
        ))}
      </div>

      {/* Show products only after a category is clicked */}
      <div style={{ flexGrow: 1 }}>
        {activeCategory ? (
          <>
            <h3 style={{ marginBottom: "1rem" }}>{activeCategory} Available</h3>

            {filteredProducts.length === 0 ? (
              <p style={{ fontStyle: "italic" }}>No products available in this category.</p>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      padding: "1rem",
                      width: "200px",
                      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                      backgroundColor: "#fff",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedProducts[p.id] ? true : false}
                      onChange={(e) => {
                        if (!e.target.checked) {
                          const copy = { ...selectedProducts };
                          delete copy[p.id];
                          setSelectedProducts(copy);
                        } else {
                          setSelectedProducts({ ...selectedProducts, [p.id]: 1 });
                        }
                      }}
                      style={{ marginBottom: "0.5rem" }}
                    />
                    <img
                      src={p.image || "https://via.placeholder.com/150"}
                      alt={p.name}
                      style={{
                        width: "150px",
                        height: "150px",
                        objectFit: "cover",
                        marginBottom: "0.5rem",
                        borderRadius: "5px",
                      }}
                    />
                    <h4 style={{ margin: "0 0 0.5rem 0" }}>{p.name}</h4>
                    <p style={{ margin: "0 0 0.5rem 0" }}>Stock: {p.qty}</p>
                    <p style={{ margin: "0 0 0.5rem 0" }}>Price: {p.price}</p>
                    {selectedProducts[p.id] && (
                      <input
                        type="number"
                        min="1"
                        max={p.qty}
                        value={selectedProducts[p.id]}
                        onChange={(e) => handleQuantityChange(e, p.id)}
                        style={{
                          width: "80px",
                          padding: "4px",
                          borderRadius: "5px",
                          border: "1px solid #ccc",
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Selected Products Summary Table */}
            {Object.keys(selectedProducts).length > 0 && (
              <div
                style={{
                  marginBottom: "1.5rem",
                  padding: "1rem",
                  borderRadius: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  backgroundColor: "#ffffff",
                }}
              >
                <h3>Selected Products Summary</h3>
                <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#ffffff" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#000000", color: "#D2691E" }}>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Product</th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Quantity</th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Price</th>
                      <th style={{ border: "1px solid #ccc", padding: "8px" }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(selectedProducts).map((id) => {
                      const product = products.find((p) => p.id === Number(id));
                      const qty = Number(selectedProducts[id]);
                      const total = qty * Number(product.price);
                      return (
                        <tr key={id}>
                          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{product.name}</td>
                          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{qty}</td>
                          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{product.price}</td>
                          <td style={{ border: "1px solid #ccc", padding: "8px" }}>{total}</td>
                        </tr>
                      );
                    })}
                    <tr style={{ fontWeight: "bold", backgroundColor: "#f9f9f9" }}>
                      <td colSpan="3" style={{ border: "1px solid #ccc", padding: "8px", textAlign: "right" }}>
                        Total:
                      </td>
                      <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                        {Object.keys(selectedProducts).reduce((sum, id) => {
                          const product = products.find((p) => p.id === Number(id));
                          return sum + Number(selectedProducts[id]) * Number(product.price);
                        }, 0)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <button
                onClick={sellProducts}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#786219",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "all 0.3s",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#7f671b")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#786219")}
              >
                Sell Selected Products
              </button>
            )}
          </>
        ) : (
          <p style={{ fontStyle: "italic", color: "#FF8C00" }}>
            <strong>Select a category above to view products.</strong>
          </p>
        )}
      </div>
    </div>
  );
}

export default Sales;
