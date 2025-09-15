import React, { useState } from "react";

function Products({ products, setProducts }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    qty: "",
    image: "", // Added field for image URL
  });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const saveProduct = () => {
    if (!form.name || !form.description || !form.category || !form.price || !form.qty || !form.image) {
      alert("Please fill all fields, including the image URL");
      return;
    }

    if (editingId) {
      setProducts(
        products.map((p) =>
          p.id === editingId ? { ...form, id: editingId } : p
        )
      );
      setEditingId(null);
    } else {
      const newProduct = { ...form, id: Date.now() };
      setProducts([...products, newProduct]);
    }

    // Reset form
    setForm({ name: "", description: "", category: "", price: "", qty: "", image: "" });
  };

  const handleEdit = (id) => {
    const productToEdit = products.find((p) => p.id === id);
    if (productToEdit) {
      setForm(productToEdit);
      setEditingId(id);
    }
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", backgroundColor: "rgba(255, 255, 255, 0)" }}>

      {/* TABLE FIRST */}
      <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 3px 8px rgba(0,0,0,0.1)", overflow: "hidden", marginBottom: "2rem" }}>
        <thead style={{ backgroundColor: "#000", color: "#D2691E" }}>
          <tr>
            <th style={{ padding: "12px", textAlign: "left" }}>Name</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Description</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Category</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Price</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Quantity</th>
            <th style={{ padding: "12px", textAlign: "left" }}>Image</th> {/* New column for image */}
            <th style={{ padding: "12px", textAlign: "left" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map(p => (
              <tr key={p.id} style={{ borderBottom: "1px solid #eee", transition: "background 0.3s" }} onMouseOver={e => e.currentTarget.style.backgroundColor = "#f9f9f9"} onMouseOut={e => e.currentTarget.style.backgroundColor = "white"}>
                <td style={{ padding: "10px" }}>{p.name}</td>
                <td style={{ padding: "10px" }}>{p.description}</td>
                <td style={{ padding: "10px" }}>{p.category}</td>
                <td style={{ padding: "10px" }}>{p.price}</td>
                <td style={{ padding: "10px" }}>{p.qty}</td>
                <td style={{ padding: "10px" }}>
                  {p.image && <img src={p.image} alt={p.name} style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "5px" }} />}
                </td>
                <td style={{ padding: "10px" }}>
                  <button onClick={() => handleEdit(p.id)} style={{ backgroundColor: "#DAA520", color: "white", border: "none", padding: "5px 10px", marginRight: "5px", cursor: "pointer" }} onMouseOver={e => e.target.style.backgroundColor = "#B8860B"} onMouseOut={e => e.target.style.backgroundColor = "#DAA520"}>Edit</button>
                  <button onClick={() => handleDelete(p.id)} style={{ backgroundColor: "white", color: "black", border: "1px solid #ccc", padding: "5px 10px", cursor: "pointer" }} onMouseOver={e => e.target.style.backgroundColor = "#f2f2f2"} onMouseOut={e => e.target.style.backgroundColor = "white"}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", padding: "15px", color: "#6c757d" }}>No products yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* FORM BELOW, NARROWED TO 50% */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", width: "50%" }}>
        <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", flex: "1 1 100%" }} />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", flex: "1 1 100%" }} />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", flex: "1 1 100%" }} />
        <input name="price" placeholder="Price" type="number" value={form.price} onChange={handleChange} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", flex: "1 1 45%" }} />
        <input name="qty" placeholder="Quantity" type="number" value={form.qty} onChange={handleChange} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", flex: "1 1 45%" }} />
        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc', flex: '1 1 100%" }} /> {/* New input for image URL */}
        <button onClick={saveProduct} style={{ padding: "10px", backgroundColor: "#786219", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold", transition: "all 0.3s" }} onMouseOver={e => e.target.style.backgroundColor = "#786219"} onMouseOut={e => e.target.style.backgroundColor = "#7f671b"}>
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </div>
    </div>
  );
}

export default Products;
