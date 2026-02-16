import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiService } from "../services/api";
import Pagination from "../components/Pagination";
import { toast } from "react-toastify";

import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";

const ProductList = () => {
  const navigate = useNavigate();

  const { categoryId } = useParams();

  const [categoryName, setCategoryName] = useState("");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState("");
  const lastTriggedElementRef = useRef(null);

  const openDeleteModal = (e, id, name) => {
    e.stopPropagation();
    lastTriggedElementRef.current = e.currentTarget;
    setDeleteId(id);
    setDeleteName(name);
    setShowDeleteModal(true);
  };

  const closeModal = () => {
    setShowDeleteModal(false);
    setDeleteId(null);
    setDeleteName("");
  };

  const deleteProduct = async () => {
    if (!deleteId) return;

    setLoading(true);
    setFetchError("");

    try {
      await apiService.deleteProduct(deleteId);
      toast.success("Usunięto produkt");

      setProducts((prev) => prev.filter((p) => p.id !== deleteId));

      closeModal();
    } catch (e) {
      console.log("delete error", e?.response?.data ?? e);
      toast.error(
        e?.response?.data?.message || "Nie udało się usunąć produktu",
      );
      setFetchError("Nie udało się usunąć produktu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!showDeleteModal) {
      lastTriggedElementRef.current?.focus?.();
    }
  }, [showDeleteModal]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setFetchError("");

      try {
        const resp = await apiService.getProductsByCategoryId(
          categoryId,
          page,
          size,
        );

        const payload = resp.data?.data;
        const list = payload?.content ?? [];
        const pages = payload?.totalPages ?? 0;

        setProducts(list);
        setTotalPages(pages);
      } catch (e) {
        console.log("Błąd:", e.response?.data);
        setFetchError("Nie udało się pobrać produktów");
      } finally {
        setLoading(false);
      }
    };

    if (categoryId) {
      fetchProducts();
    }
  }, [categoryId, page, size]);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const resp = await apiService.getCategoryById(categoryId);
        const payload = resp.data?.data ?? resp.data;
        setCategoryName(payload?.name ?? "Kategoria");
      } catch (e) {
        setCategoryName("Kategoria");
      }
    };

    if (categoryId) {
      fetchCategory();
    }
  }, [categoryId]);

  return (
    <div className="container text-center mt-4">
      <div className="row">
        <div className="col-1" />
        <div className="col">
          <div className="text-start ms-4">
            <h2>{categoryName}</h2>
          </div>
        </div>
        <div className="col-2">
          <h2>SZT</h2>
        </div>
      </div>

      <div className="border-top my-2" />

      {loading && <div>Ładowanie...</div>}
      {fetchError && <div className="text-danger">{fetchError}</div>}

      {!loading &&
        !fetchError &&
        products.map((p, index) => (
          <div key={p.id} className="row fs-5 mt-2 text-uppercase">
            <div className="col-1 align-content-center">
              {page * size + index + 1}
            </div>

            <div className="col bg-secondary rounded-2 mx-2">
              <div className="row my-2 align-items-center">
                <div className="col-10 text-start">{p.name}</div>

                <div className="col-2 d-flex justify-content-end gap-2">
                  <button
                    className="btn btn-md bg-light btn-outline-light d-flex justify-content-center"
                    onClick={() =>
                      navigate(
                        `/categories/${categoryId}/products/${p.id}/edit`,
                      )
                    }
                  >
                    <FiEdit
                      className="text-dark"
                      style={{ width: 24, height: 24 }}
                    />
                  </button>

                  <button
                    className="btn btn-md bg-light btn-outline-light d-flex justify-content-center"
                    onClick={(e) => openDeleteModal(e, p.id, p.name)}
                  >
                    <RiDeleteBin6Line
                      className="text-dark"
                      style={{ width: 24, height: 24 }}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="col-2 bg-secondary rounded-2 align-content-center">
              {p.stockQuantity}
            </div>
          </div>
        ))}

      {!loading && !fetchError && (
        <div className="d-flex justify-content-end align-items-center mt-3 gap-2">
          {totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}

          <button
            className="btn btn-md bg-light btn-outline-light"
            onClick={() =>
              navigate(`/categories/${categoryId}/products/create`)
            }
          >
            <IoMdAdd className="text-dark" />
          </button>
        </div>
      )}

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
                  <h5 className="modal-title">Czy na pewno chcesz usunąć?</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={closeModal}
                  />
                </div>

                <div className="modal-body">
                  Czy chcesz usunąć produkt: <b>{deleteName}</b> ?
                </div>

                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={deleteProduct}
                    disabled={loading}
                  >
                    usuń
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={closeModal}
                    disabled={loading}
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
    </div>
  );
};

export default ProductList;
