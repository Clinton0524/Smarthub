import React, { useState } from "react";
import ProductCard from "./ProductCard";

const products = [
  { name: "Smart Watch", price: 199, image: "https://m.media-amazon.com/images/I/515BNisImJL._SL1000_.jpg" },
  { name: "Wireless Earbuds", price: 99, image: "https://m.media-amazon.com/images/I/61kDfm8FD7L.jpg" },
  { name: "Fitness Band", price: 79, image: "https://5.imimg.com/data5/SELLER/Default/2021/2/ZI/KB/AP/123708642/71dzld5h3ul-sl1500--1000x1000.jpg" },
];

function ProductList() {
  const [openStates, setOpenStates] = useState(Array(products.length).fill(false));

  const toggleCard = (index) => {
    const newStates = openStates.map((state, i) => i === index ? !state : false); 
    setOpenStates(newStates);
  };

  return (
    <section className="product-list" id="products">
      <h2 className="head">Products</h2>
      <div className="cards">
        {products.map((product, i) => (
          <ProductCard
            key={i}
            {...product}
            isOpen={openStates[i]}
            onToggle={() => toggleCard(i)}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
