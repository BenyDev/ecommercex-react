import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useAuth } from "../services/AuthContext";

import { apiService } from "../services/api";

const Login = () => {
  const { setIsLogged } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const from = location.state?.from?.pathname || "/categories";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const resp = await apiService.login({ email, password });

      const { token, roles } = resp.data?.data ?? {};

      if (!token) {
        toast.error("Brak tokena w odpowiedzi z serwera");
        return;
      }

      apiService.saveAuthData(token, roles ?? []);
      setIsLogged(true);

      toast.success("Zalogowano");
      navigate(from, { replace: true });
    } catch (error) {
      console.log(error?.response ?? error);
      toast.error(error?.response?.data?.message || "Błędny login lub hasło");
    }
  };

  return (
    <div
      className="container-md p-4 bg-dark rounded-2 mx-auto w-100 mt-4 mb-5"
      style={{ maxWidth: 520 }}
    >
      <form onSubmit={handleSubmit} id="loginForm" className="row g-3 ">
        <div className="col-md-12 text-center text-bg-dark">
          <h2>Logowanie</h2>
        </div>

        <div className="col-md-12">
          <div className="form-floating">
            <input
              type="email"
              name="email"
              id="loginEmailInput"
              className="form-control"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="loginEmailInput">Email</label>
          </div>
        </div>
        <div className="col-md-12">
          <div className="form-floating">
            <input
              type="password"
              name="password"
              id="loginPasswordInput"
              className="form-control"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label htmlFor="loginPasswordInput">Hasło</label>
          </div>
        </div>
        <div className="col-md-12 text-center">
          <button
            type="submit"
            className="btn btn-dark btn-lg shadow-inset rounded border-secondary border-1"
          >
            Zaloguj
          </button>
        </div>
        <div className="col-md-12  d-flex justify-content-center gap-2">
          <span className="text-light">Nie masz konta?</span>
          <Link
            to="/sign-up"
            className="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover"
          >
            załóż
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
