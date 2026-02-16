import React, { useState } from "react";
import { Link } from "react-router-dom";

import { apiService } from "../services/api";

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [street, setStreet] = useState("");
  const [streetNum, setStreetNum] = useState("");
  const [localNum, setLocalNum] = useState("");
  const [city, setCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [country, setCountry] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fromData = new FormData(e.currentTarget);
    const formObject = Object.fromEntries(fromData);
    console.log(formObject);

    const resp = await apiService.register(formObject);
    console.log(resp);
  };

  return (
    <div
      className="container-md p-4 bg-dark rounded-2 mx-auto w-100 mt-4 mb-5"
      style={{ maxWidth: 620 }}
    >
      <form onSubmit={handleSubmit} className="row g-3 ">
        <div className="col-md-12 text-center text-bg-dark">
          <h2>Rejestracja</h2>
        </div>

        <div className="col-md-12 text-center text-bg-dark mt-5">
          <h3>Dane osobowe</h3>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="firstName"
              id="firstNameInput"
              className="form-control"
              placeholder="Nazwisko"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <label htmlFor="firstNameInput">Imie</label>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="lastName"
              id="lastNameInput"
              className="form-control"
              placeholder="Nazwisko"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <label htmlFor="lastNameInput">Nazwisko</label>
          </div>
        </div>

        <div className="col-md-6">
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

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="phoneNumber"
              id="phoneInput"
              className="form-control"
              placeholder="phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
            <label htmlFor="phoneInput">Nr. tel</label>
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

        <div className="col-md-12 text-center text-bg-dark mt-5">
          <h3>Adres </h3>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="street"
              id="streetInput"
              className="form-control"
              placeholder="street"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
            />
            <label htmlFor="streetInput">Ulica</label>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="streetNum"
              id="streetNumInput"
              className="form-control"
              placeholder="streetNum"
              value={streetNum}
              onChange={(e) => setStreetNum(e.target.value)}
            />
            <label htmlFor="streetNumInput">Nr. ulicy</label>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="localNum"
              id="localNumInput"
              className="form-control"
              placeholder="localNum"
              value={localNum}
              onChange={(e) => setLocalNum(e.target.value)}
            />
            <label htmlFor="streetNrInput">Lok.</label>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="zipCode"
              id="zipCodeInput"
              className="form-control"
              placeholder="zipCode"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
            />
            <label htmlFor="zipCodeInput">zip code</label>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="city"
              id="cityInput"
              className="form-control"
              placeholder="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <label htmlFor="cityInput">Miasto</label>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating">
            <input
              type="text"
              name="country"
              id="countryInput"
              className="form-control"
              placeholder="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
            <label htmlFor="countryInput">Państwo</label>
          </div>
        </div>

        <div className="col-md-12 text-center">
          <button
            type="submit"
            className="btn btn-dark btn-lg shadow-inset rounded border-secondary border-1"
          >
            Zarejestruj
          </button>
        </div>
        <div className="col-md-12  d-flex justify-content-center gap-2">
          <span className="text-light">Masz już konto?</span>
          <Link
            to="/login"
            className="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover"
          >
            zaloguj
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
