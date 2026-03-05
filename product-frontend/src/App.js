import React, { useState } from "react";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import ProductDetails from "./components/ProductDetails";
import API from "./api";
import "./App.css";

function App() {
    const [view, setView] = useState("list");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [isCatalogExpanded, setIsCatalogExpanded] = useState(false);
    const [alert, setAlert] = useState({ show: false, msg: "", type: "" });

    const showAlert = (msg, type = "success") => {
        setAlert({ show: true, msg, type });
        setTimeout(() => setAlert({ show: false, msg: "", type: "" }), 3000);
    };

    const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

    const deleteProduct = async (id) => {
        if (window.confirm("Do you really want to delete this product?")) {
            try {
                await API.delete(`/${id}`);
                showAlert("Product deleted successfully!", "danger");
                triggerRefresh();
                setView("list");
            } catch (err) {
                showAlert("Error connecting to server", "danger");
            }
        }
    };

    return (
        <div className="container">
            {alert.show && (
                <div className="toast" style={{ backgroundColor: alert.type === "success" ? "#28a745" : "#dc3545" }}>
                    {alert.msg}
                </div>
            )}

            <header className="header">
                <h1 onClick={() => { setView("list"); setIsCatalogExpanded(false); }} style={{ cursor: "pointer" }}>
                    MyStore <span style={{ fontSize: '0.4em', color: '#666' }}>ADMIN</span>
                </h1>
                <button className="btn btn-primary" onClick={() => { setSelectedProduct(null); setView("add"); }}>
                    + Add Product
                </button>
            </header>

            <main>
                {view === "list" && (
                    <ProductList 
                        onView={(p) => { setSelectedProduct(p); setView("details"); }} 
                        refreshTrigger={refreshTrigger}
                        showAll={isCatalogExpanded}
                        setShowAll={setIsCatalogExpanded}
                    />
                )}

                {view === "details" && (
                    <ProductDetails 
                        product={selectedProduct} 
                        onBack={() => setView("list")}
                        onEdit={() => setView("edit")}
                        onDelete={() => deleteProduct(selectedProduct.id)}
                    />
                )}

                {(view === "add" || view === "edit") && (
                    <ProductForm 
                        existingProduct={selectedProduct} 
                        onCancel={() => setView("list")}
                        onSuccess={(msg) => {
                            showAlert(msg);
                            triggerRefresh();
                            setView("list");
                        }} 
                    />
                )}
            </main>
        </div>
    );
}

export default App;