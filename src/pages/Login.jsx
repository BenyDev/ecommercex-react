import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div
      className="container-md p-4 bg-dark rounded-2 mx-auto w-100 mt-5"
      style={{ maxWidth: 520 }}
    >
      <form className="row g-3 ">
        <div className="col-md-12 text-center text-bg-dark">
          <h2>Sign in</h2>
        </div>

        <div className="col-md-12">
          <div className="form-floating">
            <input
              type="email"
              name="email"
              id="loginEmailInput"
              className="form-control"
              placeholder="name@example.com"
            />
            <label htmlFor="loginEmailInput">Email address</label>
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
            />
            <label htmlFor="loginPasswordInput">password</label>
          </div>
        </div>
        <div className="col-md-12 text-center">
          <button className="btn btn-dark btn-lg shadow-inset rounded border-secondary border-1">
            Sign in
          </button>
        </div>
        <div className="col-md-12  d-flex justify-content-center gap-2">
          <span className="text-light">Nie masz konta?</span>
          <Link
            to="/register"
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
