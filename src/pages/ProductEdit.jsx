import React, { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiService } from "../services/api";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { toast } from "react-toastify";

const ProductEdit = () => {
  const { categoryId, productId } = useParams();
  const navigate = useNavigate();

  const isCreate = useMemo(() => !productId, [productId]);

  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  const [units, setUnits] = useState([]);
  const [brands, setBrands] = useState([]);

  const [product, setProduct] = useState(null);

  const [form, setForm] = useState({
    id: productId ? Number(productId) : null,
    name: "",
    price: "",
    description: "",
    unit: "PIECE",
    stockQuantity: 0,
    weight: "",
    images: [],
    active: true,
    brandId: "",
    belongsToCategory: Number(categoryId),
  });

  const [newFiles, setNewFiles] = useState([]);

  const setField = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const removeKeptImage = (url) => {
    setForm((prev) => ({
      ...prev,
      images: (prev.images ?? []).filter((x) => x !== url),
    }));
  };

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const resp = await apiService.getCategoryById(categoryId);
        const payload = resp.data?.data ?? resp.data;
        setCategoryName(payload?.name ?? "Kategoria");
      } catch {
        setCategoryName("Kategoria");
      }
    };

    if (categoryId) fetchCategory();
  }, [categoryId]);

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [u, b] = await Promise.all([
          apiService.getAllUnits(),
          apiService.getAllBrands(),
        ]);

        setUnits(u.data ?? []);
        setBrands(b.data?.data ?? []);
      } catch (e) {
        console.log("meta error", e);
      }
    };

    fetchMeta();
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setFetchError("");

      try {
        const resp = await apiService.getProductById(productId);
        const p = resp.data?.data ?? resp.data;

        setProduct(p);

        setForm({
          id: Number(p.id),
          name: p.name ?? "",
          price: p.price ?? "",
          description: p.description ?? "",
          unit: p.unit ?? "PIECE",
          stockQuantity: p.stockQuantity ?? 0,
          weight: p.weight ?? "",
          images: Array.isArray(p.images) ? p.images : [],
          active: p.active ?? true,
          brandId: p.brandId ?? "",
          belongsToCategory: Number(categoryId),
        });

        setNewFiles([]);
      } catch (e) {
        console.log(e);
        setFetchError("Nie udało się pobrać produktu");
      } finally {
        setLoading(false);
      }
    };

    if (!isCreate && productId) fetchProduct();
  }, [isCreate, productId, categoryId]);

  useEffect(() => {
    if (!isCreate) return;

    setProduct(null);
    setFetchError("");
    setNewFiles([]);

    setForm({
      id: null,
      name: "",
      price: "",
      description: "",
      unit: "PIECE",
      stockQuantity: 0,
      weight: "",
      images: [],
      active: true,
      brandId: "",
      belongsToCategory: Number(categoryId),
    });
  }, [isCreate, categoryId]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFetchError("");

    try {
      const base = {
        name: form.name,
        price: Number(form.price),
        description: form.description,
        unit: form.unit,
        stockQuantity: Number(form.stockQuantity),
        weight: Number(form.weight),
        active: !!form.active,
        brandId: Number(form.brandId),
      };

      if (isCreate) {
        const createPayload = {
          ...base,
          categoryId: Number(categoryId),
        };

        await apiService.createProductMultipart(createPayload, newFiles);
        toast.success("Produkt utworzony");
      } else {
        const updatePayload = {
          ...base,
          id: Number(form.id),
          images: form.images ?? [],
          belongsToCategory: Number(form.belongsToCategory),
        };

        await apiService.updateProductMultipart(updatePayload, newFiles);
        toast.success("Produkt zedytowany");
      }

      navigate(`/categories/${categoryId}/products`);
    } catch (e2) {
      console.log("save error", e2?.response?.data ?? e2);
      toast.warning("Błędne dane");
    } finally {
      setLoading(false);
    }
  };

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(productId);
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
      closeModal();
      navigate(`/categories/${categoryId}/products`);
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

  const rowNumber = 1;

  return (
    <div className="container text-center mt-4">
      <div className="row">
        <div className="col-1"></div>
        <div className="col">
          <div className="text-start ms-4">
            <h2 className="text-uppercase">
              {categoryName} {isCreate ? "- nowy produkt" : "- edycja"}
            </h2>
          </div>
        </div>
        <div className="col-2">
          <h2>SZT</h2>
        </div>
      </div>

      <div className="border-top my-2"></div>

      {loading && <div className="text-light">Ładowanie...</div>}
      {fetchError && <div className="text-danger">{fetchError}</div>}

      <div className="row fs-5 mt-2 text-uppercase align-items-stretch">
        <div className="col-1 align-content-center">{rowNumber}</div>

        <div className="col bg-secondary rounded-2 mx-2">
          <div className="row my-2 align-items-center">
            <div className="col-10 text-start">
              {isCreate
                ? form.name || "NOWY PRODUKT"
                : form.name || product?.name || ""}
            </div>

            <div className="col-2 d-flex justify-content-end gap-2">
              <button
                type="button"
                disabled={true}
                className="btn btn-md bg-light btn-outline-light d-flex justify-content-center"
              >
                <FiEdit
                  className="text-dark"
                  style={{ width: 24, height: 24 }}
                />
              </button>

              <button
                type="button"
                disabled={isCreate}
                className="btn btn-md bg-light btn-outline-light d-flex justify-content-center"
                onClick={(e) => {
                  openDeleteModal(
                    e,
                    Number(productId),
                    form.name || product?.name || "",
                  );
                }}
              >
                <RiDeleteBin6Line
                  className="text-dark"
                  style={{ width: 24, height: 24 }}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="col-2">
          <div className="bg-secondary rounded-2 h-100 d-flex align-items-center justify-content-center py-2">
            {form.stockQuantity}
          </div>
        </div>
      </div>

      <form className="mt-3" onSubmit={onSubmit}>
        <div className="row">
          <div className="col-1"></div>

          <div className="col-11">
            <div className="form-floating">
              <input
                className="form-control mb-2"
                placeholder="NAZWA"
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                id="nazwa"
              />
              <label htmlFor="nazwa">Nazwa</label>
            </div>

            <div className="form-floating">
              <input
                className="form-control mb-2"
                placeholder="OPIS"
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                id="opis"
              />
              <label htmlFor="opis">Opis</label>
            </div>

            <div className="form-floating">
              <input
                className="form-control mb-2"
                placeholder="CENA"
                type="number"
                step="0.50"
                value={form.price}
                onChange={(e) => setField("price", e.target.value)}
                id="cena"
              />
              <label htmlFor="cena">Cena</label>
            </div>

            <select
              className="form-select mb-2"
              value={form.unit}
              onChange={(e) => setField("unit", e.target.value)}
            >
              {units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>

            <div className="form-floating">
              <input
                className="form-control mb-2"
                placeholder="ILOŚĆ"
                type="number"
                value={form.stockQuantity}
                onChange={(e) => setField("stockQuantity", e.target.value)}
                id="ilosc"
              />
              <label htmlFor="ilosc">Ilość</label>
            </div>

            <div className="form-floating">
              <input
                className="form-control mb-2"
                placeholder="WAGA"
                type="number"
                step="0.01"
                value={form.weight}
                onChange={(e) => setField("weight", e.target.value)}
                id="waga"
              />
              <label htmlFor="waga">Waga</label>
            </div>

            {!isCreate && (
              <div className="bg-secondary rounded-2 p-2 mb-2 text-start">
                <div className="text-uppercase small opacity-75 mb-2">
                  Zdjęcia (zapisane)
                </div>

                {(form.images ?? []).length === 0 ? (
                  <div className="small opacity-75">Brak zdjęć</div>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {form.images.map((url) => (
                      <div
                        key={url}
                        className="d-flex align-items-center justify-content-between bg-dark rounded-2 p-2"
                      >
                        <div
                          className="small text-truncate"
                          style={{ maxWidth: "75%" }}
                        >
                          {url}
                        </div>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-light"
                          onClick={() => removeKeptImage(url)}
                        >
                          Usuń z produktu
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="mb-2 text-start">
              <label className="form-label text-uppercase small opacity-75">
                Zdjęcia (dodaj nowe)
              </label>
              <input
                className="form-control"
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => setNewFiles(Array.from(e.target.files || []))}
              />
            </div>

            <div className="form-check form-switch text-start mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                checked={!!form.active}
                onChange={(e) => setField("active", e.target.checked)}
                id="activeSwitch"
              />
              <label
                className="form-check-label text-uppercase"
                htmlFor="activeSwitch"
              >
                Czy aktywny
              </label>
            </div>

            <select
              className="form-select mb-3"
              value={form.brandId}
              onChange={(e) => setField("brandId", e.target.value)}
            >
              <option value="" disabled>
                MARKA
              </option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <div className="d-flex justify-content-end">
              <button
                className="btn btn-light px-4"
                type="submit"
                disabled={loading}
              >
                {isCreate ? "DODAJ" : "ZAPISZ"}
              </button>

              <button
                className="btn btn-outline-light ms-2"
                type="button"
                onClick={() => navigate(`/categories/${categoryId}/products`)}
              >
                ANULUJ
              </button>
            </div>
          </div>
        </div>
      </form>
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

export default ProductEdit;
