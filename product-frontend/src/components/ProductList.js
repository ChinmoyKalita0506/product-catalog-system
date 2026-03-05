import React, { useEffect, useState } from "react";
import API from "../api";

function ProductList({ onView, refreshTrigger, showAll, setShowAll }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await API.get("");
                setProducts(res.data);
            } catch (err) { console.error(err); }
        };
        fetchProducts();
    }, [refreshTrigger]);

    const displayedProducts = showAll ? products : products.slice(0, 2);

    return (
        <div className="fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>{showAll ? "Full Catalog" : "Recent Products"}</h2>
                {showAll && <button className="btn-link" onClick={() => setShowAll(false)}>Collapse List</button>}
            </div>
            
            <div className="list-container">
                {displayedProducts.map((p) => (
                    <div key={p.id} className="card-item">
                        <div>
                            <strong>{p.name}</strong>
                            <div className="text-muted">₹{p.price} • {p.category}</div>
                        </div>
                        {showAll && (
                            <button className="btn btn-secondary" onClick={() => onView(p)}>View Details</button>
                        )}
                    </div>
                ))}
            </div>

            {!showAll && products.length > 0 && (
                <button className="btn btn-outline-primary" style={{ width: "100%", marginTop: "20px" }} onClick={() => setShowAll(true)}>
                    View All Products ({products.length})
                </button>
            )}
        </div>
    );
}

export default ProductList;