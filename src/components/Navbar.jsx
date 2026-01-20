import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand">Ecommercex</a>

        <ul className="navbar-nav gap-4 ">
          <li className="nav-item">
            <Link className="nav-link" to="/wishlist">
              WishList
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/product">
              Products
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/login">
              Sign up
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
