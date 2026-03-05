📦 Product Catalog System
A professional, full-stack application for managing a product inventory. This project demonstrates a clean integration between a Spring Boot backend and a React frontend, featuring a responsive UI and full CRUD (Create, Read, Update, Delete) capabilities.

🚀 Features
Smart Catalog View: Initially displays a "Preview" of recent products, expanding to a full catalog upon request.

Dynamic Inventory Tracking: Manage products with real-time status updates (Available / Not Available).

Integrated CRUD Operations:

Add: Seamlessly register new products with specific categories and pricing.

View: Deep-dive into specific product details with a dedicated management screen.

Update: Modify existing product information with built-in confirmation safeguards.

Delete: Remove products from the catalog with a safety confirmation prompt.

Professional UX:

Real-time Toast Notifications for immediate feedback on actions.

State persistence that "remembers" your view when navigating back from details.

Modern, card-based interface with status color-coding.

🛠️ Tech Stack
Backend
Framework: Spring Boot

Language: Java

Architecture: MVC (Model-View-Controller) with Service Layer

Storage: In-memory ArrayList

Frontend
Library: React.js

Communication: Axios for REST API calls

Styling: Custom CSS with a focus on professional administrative dashboards.

📂 Project Structure
Backend (Spring Boot)
Product.java: The model defining product attributes (ID, Name, Description, Price, Category, and Stock Status).

ProductController.java: Handles REST API endpoints for communication with the frontend.

ProductService.java: Manages business logic and in-memory data storage.

CorsConfig.java: Configures cross-origin resource sharing to allow React to communicate with the API.

Frontend (React)
App.js: The core engine managing state, views, and notifications.

api.js: Centralized Axios configuration.

ProductList.js: Logic for preview and full catalog display.

ProductForm.js: Unified form for adding and updating products with dropdown status.

ProductDetails.js: Management view for individual items.

🔧 Installation & Setup
1. Backend Setup
Open the project in your preferred IDE (IntelliJ or VS Code).

Ensure you have Maven installed.

Run ProductcatalogApplication.java.

The server will start on http://localhost:8080.

2. Frontend Setup
Navigate to the product-frontend folder in your terminal.

Run npm install to install dependencies.

Run npm start to launch the application.

Open http://localhost:3000 in your browser.

📝 Assignment Requirements Fulfilled
Build a simple API to manage products (Add, View All, View Single, Update, Delete).

Data Model: Includes Name, Description, Price, Category, and Stock Status.

Interface: A clean, functional UI connecting to the backend.

Storage: Data is managed in-memory as per requirements.

Developed by Chinmoy