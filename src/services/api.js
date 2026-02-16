import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export const apiService = {
  saveAuthData: (token, roles) => {
    localStorage.setItem("token", token);
    localStorage.setItem("roles", JSON.stringify(roles));
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("roles");
  },

  hasRole(role) {
    const roles = localStorage.getItem("roles");
    return roles ? JSON.parse(roles).includes(role) : false;
  },

  isAuthenticated: () => {
    return localStorage.getItem("token") !== null;
  },

  isAdmin() {
    return this.hasRole("ADMIN");
  },

  isCustomer() {
    return this.hasRole("CUSTOMER");
  },

  login: (body) => {
    return api.post("/auth/login", body);
  },

  register: (body) => {
    return api.post("/auth/register", body);
  },

  getProductsByCategoryId: (categoryId, page = 0, size = 10) => {
    return api.get(`/products/category/${categoryId}`, {
      params: { page, size },
    });
  },

  getProductById: (id) => {
    return api.get(`/products/${id}`);
  },

  getAllUnits: () => {
    return api.get("/products/units");
  },

  deleteProduct: (id) => {
    return api.delete(`/products/${id}`);
  },

  createProductMultipart: (dataObj, files = []) => {
    const form = new FormData();

    form.append(
      "data",
      new Blob([JSON.stringify(dataObj)], { type: "application/json" }),
    );

    if (files && files.length) {
      [...files].forEach((f) => form.append("files", f));
    }

    return api.post("/products", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  updateProductMultipart: (dataObj, files = []) => {
    const form = new FormData();

    form.append(
      "data",
      new Blob([JSON.stringify(dataObj)], { type: "application/json" }),
    );

    if (files && files.length) {
      [...files].forEach((f) => form.append("files", f));
    }

    return api.put("/products", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  getAllCategories: (page = 0, size = 50) => {
    return api.get("/category", { params: { page, size } });
  },
  getCategoryById: (id) => {
    return api.get(`/category/${id}`);
  },

  createCategory: (body) => {
    return api.post("/category", body);
  },
  updateCategory: (id, body) => {
    return api.patch(`/category/${id}`, body);
  },
  deleteCategory: (id) => {
    return api.delete(`/category/${id}`);
  },

  getAllBrands: () => {
    return api.get("/brand");
  },
};

export default api;
