import React from "react";

function ProductCard({ name, price, image, isOpen, onToggle }) {
  return (
    <div className="card" style={{ position: "relative" }}>
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>${price}</p>
      <button onClick={onToggle}>
        {isOpen ? "Close Details" : "View Details"}
      </button>

      {isOpen && (
        <div className="modal">
          <p>More details about {name}...</p>
          <button onClick={onToggle}>Close</button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
