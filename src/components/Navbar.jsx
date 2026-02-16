import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../services/AuthContext";
import { apiService } from "../services/api";

const Navbar = () => {
  const { isLogged } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    apiService.logout();
    setIsLogged(false);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand">Ecommercex</a>

        <ul className="navbar-nav gap-4 ">
          <li className="nav-item">
            <Link className="nav-link" to="/wishlist">
              Ulubione
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/product">
              Produkty
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/categories">
              Kategorie
            </Link>
          </li>
          <li className="nav-item">
            {!isLogged ? (
              <Link className="nav-link" to="/login">
                Zaloguj
              </Link>
            ) : (
              <Link className="nav-link" to="/login" onClick={handleLogout}>
                Wyloguj
              </Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
