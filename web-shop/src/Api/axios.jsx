import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7124",
});

export const getArticles = async (filter = 0) => {
  const response = await api.get(`/articles?_filter=${filter}`);
  return response.data;
};

export const getArticleById = async (id) => {
  const response = await api.get(`/articles/${id}`);
  return response.data;
};

export const createArticle = async (article) => {
  const response = await api.post("/articles", article);
  return response.data;
};

export const deleteArticle = async (id) => {
  const response = await api.delete(`/articles/${id}`);
  return response.data;
};

export const updateArticle = async (id, article) => {
  const response = await api.put(`/articles/${id}`, article);
  return response.data;
};
export const createCart = async (userId) => {
  const response = await api.post(`/carts/`, userId);
  return response.data;
};
export const getCartByUserId = async (id) => {
  const response = await api.get(`/carts/${id}`);
  return response.data;
};
export const createCartArticle = async (cartArticle) => {
  const response = await api.post(`/cart-articles/`, cartArticle);
  return response.data;
};
export const updateCartArticleQuantity = async (id, quantity) => {
  const response = await api.put(`/cart-articles/${id}?quantity=${quantity}`);
  return response.data;
};
export const deleteCartArticle = async (id) => {
  const response = await api.delete(`/cart-articles/${id}`);
  return response.data;
};
export const finishCart = async (userId) => {
  const response = await api.put(`/carts/${userId}`);
  return response.data;
};
export default api;
