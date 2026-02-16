import React, { useState } from "react";

const CreateCategoryForm = ({ onCreate, onCancel, loading }) => {
  const [categoryName, setCategoryName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(categoryName);
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      <div className="col-12">
        <div className="form-floating">
          <input
            type="text"
            id="categoryNameInput"
            className="form-control"
            placeholder="nazwa kategorii"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <label htmlFor="categoryNameInput" className="text-light">
            Nazwa kategorii
          </label>
        </div>
      </div>

      <div className="col-12 d-flex gap-2 justify-content-end mt-3">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Anuluj
        </button>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          Utwórz
        </button>
      </div>
    </form>
  );
};

export default CreateCategoryForm;
