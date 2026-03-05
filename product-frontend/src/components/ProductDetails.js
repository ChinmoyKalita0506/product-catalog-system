import React from "react";

function ProductDetails({ product, onBack, onEdit, onDelete }) {
    const isAvail = product.stock === "Available";

    return (
        <div className="card">
            <button className="btn-link" onClick={onBack} style={{ marginBottom: "15px" }}>← Back to Catalog</button>
            <div className="details-header">
                <h2>{product.name}</h2>
                <span className={`badge ${isAvail ? "bg-success" : "bg-danger"}`}>{product.stock}</span>
            </div>
            <p className="price-tag">₹{product.price}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <div className="description-box">
                <strong>Description:</strong>
                <p>{product.description || "No description provided."}</p>
            </div>
            
            <div className="btn-group" style={{ marginTop: "20px" }}>
                <button className="btn btn-warning" onClick={onEdit}>Edit</button>
                <button className="btn btn-danger" onClick={onDelete}>Delete</button>
            </div>
        </div>
    );
}

export default ProductDetails;