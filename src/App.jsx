import { useState } from "react";
import "./App.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Login from "./pages/Login.jsx";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Register from "./pages/Register.jsx";
import CategoryList from "./pages/CategoryList.jsx";
import ProductList from "./pages/ProductList.jsx";
import ProductEdit from "./pages/ProductEdit.jsx";

import { AdminRoute } from "./services/guard.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className=" flex-md-grow-1">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/sign-up" element={<Register />} />

            <Route path="/categories" element={<CategoryList />} />

            <Route
              path="/categories/:categoryId/products"
              element={<AdminRoute element={<ProductList />} />}
            />

            <Route
              path="/categories/:categoryId/products/create"
              element={<AdminRoute element={<ProductEdit />} />}
            />

            <Route
              path="/categories/:categoryId/products/:productId/edit"
              element={<AdminRoute element={<ProductEdit />} />}
            />
          </Routes>
        </main>

        <Footer />
        <ToastContainer />
      </div>
    </BrowserRouter>
  );
}

export default App;
