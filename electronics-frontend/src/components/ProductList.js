import React, { useEffect, useState } from "react";

import "../App.css";

function ProductList({addToCart}){

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/api/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);




    return (
        <div className="container">
            

            <div className="product-grid">
                {products.map((product) => (
                    <div className="card" key={product.id}>
                        <img
                            src={`/images/${product.image}`}
                            alt={product.name}
                            className="product-img"
                        />
                        <h2>{product.name}</h2>
                        <p>{product.description}</p>
                        <h3>₹{product.price}</h3>
                        <button onClick={()=> addToCart(product)}>
                            Add to Cart
                            
                            </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;