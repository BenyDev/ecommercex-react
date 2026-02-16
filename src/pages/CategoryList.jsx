import React, { useState, useEffect, useMemo, useRef } from "react";
import { apiService } from "../services/api";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { TfiSave } from "react-icons/tfi";
import { IoMdAdd } from "react-icons/io";
import CreateCategoryForm from "../components/CreateCategoryForm";
import Pagination from "../components/Pagination";

const CategoryList = () => {
  const isAdmin = apiService.isAdmin();

  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [editError, setEditError] = useState("");

  const [deleteId, setDeleteId] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const lastTriggedElementRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      setFetchError("");

      try {
        const resp = await apiService.getAllCategories(page, size);

        const payload = resp.data?.data ?? resp.data;

        console.log(payload);

        const list = Array.isArray(payload?.content)
          ? payload.content
          : Array.isArray(payload)
            ? payload
            : [];
        const pages = payload?.totalPages ?? 0;

        setCategories(list);
        setTotalPages(pages);
      } catch (err) {
        setFetchError("Nie udało się pobrać kategorii");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [page, size]);

  useEffect(() => {
    if (!showCreateModal && !showDeleteModal) {
      lastTriggedElementRef.current?.focus?.();
    }
  }, [showCreateModal, showDeleteModal]);

  const validateCategoryName = (name) => {
    const v = name.trim();
    if (!v) return "Nazwa nie może być pusta";
    if (v.length < 3) return "Nazwa musi mieć min. 3 znaki";
    if (v.length > 50) return "Nazwa może mieć max. 50 znaków";
    return "";
  };

  const updateCategory = async (id) => {
    const validMsg = validateCategoryName(editValue);

    if (validMsg) {
      setEditError(validMsg);
      return;
    }

    setLoading(true);
    setEditError("");

    try {
      const name = editValue.trim();
      const body = { name: name };
      console.log(body.name);

      const resp = await apiService.updateCategory(id, body);
      const updated = resp.data?.data ?? resp.data;

      setCategories((prev) => {
        const newCategoryList = prev.map((category) =>
          category.id === id ? { ...category, ...updated } : category,
        );
        return newCategoryList;
      });

      setEditingId(null);
      setEditValue("");
    } catch (error) {
      setFetchError(
        error?.response?.data?.message ||
          "Nie udało się zaktualizować kategorii",
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id) => {
    setLoading(true);
    setFetchError("");

    try {
      const resp = await apiService.deleteCategory(id);
      const message = resp.data?.message ?? resp.data;

      setCategories((prev) => prev.filter((category) => category.id !== id));

      setEditingId(null);
      setEditValue("");

      closeModal();
      toast.success("Usunięto kategorię");
    } catch (error) {
      setFetchError(
        error?.response?.data?.message || "Nie udało się usunąć kategorii",
      );
      toast.error("Nie udało się usunąć kategorii");
    } finally {
      setLoading(false);
      setDeleteId(null);
    }
  };

  const createCategory = async (name) => {
    const body = { name: name.trim() };
    if (!body.name) {
      toast.error("Nazwa nie może być pusta");
      return;
    }

    setLoading(true);
    setFetchError("");

    try {
      const resp = await apiService.createCategory(body);
      const created = resp.data?.data ?? resp.data;

      setCategories((prev) => [created, ...prev]);

      toast.success("Utworzono kategorię");
      setShowCreateModal(false);
    } catch (e) {
      setFetchError(
        e?.response?.data?.message || "Nie udało się utworzyć kategorii",
      );
      toast.error("Nie udało się utworzyć kategorii");
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = (e) => {
    lastTriggedElementRef.current = e.currentTarget;
    setShowCreateModal(true);
  };
  const openDeleteModal = (e, id, name) => {
    lastTriggedElementRef.current = e.currentTarget;
    setDeleteId(id);
    setEditValue(name);
    setShowDeleteModal(true);
  };

  const closeModal = () => {
    setShowCreateModal(false);
    setShowDeleteModal(false);
  };

  return (
    <div className="container bg-dark mt-4">
      <table className="table table-dark caption-top">
        <caption className="text-capitalize text-light text-xl-start"></caption>

        <thead>
          <tr>
            <th scope="col" style={{ width: "10%" }}></th>
            <th scope="col">
              <h2 className="text-capitalize">nazwa kategorii</h2>
            </th>
          </tr>
        </thead>

        <tbody className="table-group-divider">
          {loading && (
            <tr>
              <td colSpan={2} className="text-light py-3">
                Ładowanie...
              </td>
            </tr>
          )}

          {!loading && fetchError && (
            <tr>
              <td colSpan={2} className="text-danger py-3">
                {fetchError}
              </td>
            </tr>
          )}

          {!loading &&
            !fetchError &&
            Array.isArray(categories) &&
            categories.map((item, index) => {
              const { id, name } = item;
              const isRowEditing = editingId === id;

              return (
                <tr
                  key={id}
                  className="mt-4"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    if (!isRowEditing) {
                      navigate(`/categories/${id}/products`);
                    }
                  }}
                >
                  <th scope="row" className="text-center h3">
                    {page * size + index + 1}
                  </th>

                  <td className="bg-secondary rounded-2">
                    <div className="row row-cols-2 align-items-center">
                      <div className="col text-light">
                        {!isRowEditing ? (
                          name
                        ) : (
                          <>
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => {
                                setEditValue(e.target.value);
                                if (editError) setEditError("");
                              }}
                              className={`form-control ${editError ? "is-invalid" : ""} `}
                            />
                            {editError && (
                              <div className="invalid-feedback d-block">
                                {" "}
                                {editError}
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      <div className="col text-end">
                        {isAdmin && (
                          <>
                            {!isRowEditing ? (
                              <button
                                className="btn btn-md bg-light btn-outline-light me-2"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingId(id);
                                  setEditValue(name);
                                  setEditError("");
                                }}
                              >
                                <FiEdit className="text-dark" />
                              </button>
                            ) : (
                              <button
                                className="btn btn-md bg-light btn-outline-light me-2"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateCategory(id);
                                }}
                                disabled={loading}
                              >
                                <TfiSave className="text-dark" />
                              </button>
                            )}
                            <button
                              className="btn btn-md bg-light btn-outline-light"
                              onClick={(e) => {
                                e.stopPropagation();
                                openDeleteModal(e, id, name);
                              }}
                            >
                              <RiDeleteBin6Line className="text-dark" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
        </tbody>

        <tfoot>
          <tr>
            <td colSpan={2}>
              <div className="d-flex justify-content-end align-items-center">
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  className="me-2"
                />
                {isAdmin && (
                  <button
                    className="btn btn-md bg-light btn-outline-light"
                    onClick={openCreateModal}
                  >
                    <IoMdAdd className="text-dark" />
                  </button>
                )}
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
      {showDeleteModal && (
        <>
          <div
            className="modal d-block"
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div
                className="modal-content bg-dark text-light"
                data-bs-theme="dark"
              >
                <div className="modal-header">
                  <h5 className="modal-title">Czy na pewno chcesz usunąc?</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={closeModal}
                  />
                </div>

                <div className="modal-body">
                  Czy chcesz usunąć kategorię: {editValue}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    data-bs-dismiss="deleteCategoryModal"
                    onClick={() => deleteCategory(deleteId)}
                  >
                    usuń
                  </button>
                  <button
                    className="btn btn-primary"
                    data-bs-dismiss="deleteCategoryModal"
                    onClick={closeModal}
                  >
                    zamknij
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show" />
        </>
      )}

      {showCreateModal && (
        <>
          <div
            className="modal d-block"
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div
                className="modal-content bg-dark text-light"
                data-bs-theme="dark"
              >
                <div className="modal-header">
                  <h5 className="modal-title">Utwórz kategorię</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={closeModal}
                  />
                </div>

                <div className="modal-body">
                  <CreateCategoryForm
                    loading={loading}
                    onCancel={closeModal}
                    onCreate={(name) => createCategory(name)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show" />
        </>
      )}
    </div>
  );
};

export default CategoryList;
