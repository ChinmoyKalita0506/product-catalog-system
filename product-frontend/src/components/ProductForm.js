import React, { useState, useEffect } from "react";
import API from "../api";

function ProductForm({ existingProduct, onSuccess, onCancel }) {
    const [product, setProduct] = useState({
        name: "", description: "", price: "", category: "", stock: "Available"
    });

    useEffect(() => {
        if (existingProduct) setProduct(existingProduct);
    }, [existingProduct]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const action = existingProduct ? "update" : "add";
        
        if (!window.confirm(`Are you sure you want to ${action} this product?`)) return;

        try {
            if (existingProduct) {
                await API.put(`/${existingProduct.id}`, product);
                onSuccess("Product updated successfully!");
            } else {
                await API.post("", product);
                onSuccess("Product added successfully!");
            }
        } catch (err) { alert("Failed to save product."); }
    };

    return (
        <div className="card">
            <h3>{existingProduct ? "Update Product Information" : "Register New Product"}</h3>
            <form onSubmit={handleSubmit} className="form-layout">
                <input className="input-field" placeholder="Product Name" value={product.name} onChange={(e) => setProduct({...product, name: e.target.value})} required />
                <textarea className="input-field" placeholder="Description" value={product.description} onChange={(e) => setProduct({...product, description: e.target.value})} />
                <input className="input-field" type="number" placeholder="Price" value={product.price} onChange={(e) => setProduct({...product, price: e.target.value})} required />
                <input className="input-field" placeholder="Category" value={product.category} onChange={(e) => setProduct({...product, category: e.target.value})} />
                
                <div className="status-group">
                    <label>Stock Status:</label>
                    <select className="input-field" value={product.stock} onChange={(e) => setProduct({...product, stock: e.target.value})}>
                        <option value="Available">Available</option>
                        <option value="Not Available">Not Available</option>
                    </select>
                </div>

                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">Confirm & Save</button>
                    <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;