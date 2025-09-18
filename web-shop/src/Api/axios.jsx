import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7124",
});

export const getArticles = async () => {
  const response = await api.get("/articles");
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

export default api;
