package com.example.productcatalog.model;

public class Product {

    private Long id;
    private String name;
    private String description;
    private double price;
    private String category;
    private String stock; // Changed from int to String

    public Product() {}

    public Product(Long id, String name, String description, double price, String category, String stock) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.stock = stock;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getStock() { return stock; } // Changed return type
    public void setStock(String stock) { this.stock = stock; } // Changed parameter type
}