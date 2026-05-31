import React from "react";

function App() {
  const products = [
    { id: 1, name: "Shoes", price: 2000, inStock: true },
    { id: 2, name: "Watch", price: 1500, inStock: false },
    { id: 3, name: "Bag", price: 1200, inStock: true },
    { id: 4, name: "Headphones", price: 3000, inStock: false }
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🛒 Product Mall</h1>

      {products.map((product) => (
        <div key={product.id} style={{
          border: "1px solid black",
          margin: "10px",
          padding: "10px"
        }}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>

          {/* Conditional UI */}
          {product.inStock ? (
            <button>Buy Now</button>
          ) : (
            <p style={{ color: "red" }}>Out of Stock</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;