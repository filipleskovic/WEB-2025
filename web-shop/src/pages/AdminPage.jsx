import { useEffect, useState } from "react";
import {
  getArticles,
  createArticle,
  deleteArticle,
  getArticleById,
  updateArticle,
} from "../Api/axios";
import ArticleTable from "../components/articles/ArticleTable";
import { CategoryType } from "../parses/CategoryParser";

function AdminPage() {
  const [articles, setArticles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    quantity: "",
    category: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getArticles();
        setArticles(data);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };
    fetchData();
  }, []);

  const handleOpen = () => {
    setEditingId(null);
    setFormData({
      name: "",
      image: "",
      price: "",
      quantity: "",
      category: "",
    });
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        image: formData.image,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity, 10),
        category: parseInt(formData.category, 10),
      };

      if (editingId) {
        const updated = await updateArticle(editingId, payload);
        setArticles((prev) =>
          prev.map((a) => (a.id === editingId ? updated : a))
        );
      } else {
        const newArticle = await createArticle(payload);
        setArticles((prev) => [...prev, newArticle]);
      }

      handleClose();
    } catch (error) {
      console.error("Error submitting article:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteArticle(id);
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } catch (error) {
      console.error("Error deleting article:", error);
    }
  };

  const handleUpdate = async (article) => {
    try {
      const data = await getArticleById(article.id);
      setFormData({
        name: data.name,
        image: data.image,
        price: data.price,
        quantity: data.quantity,
        category: data.category,
      });
      setEditingId(parseInt(article.id));
      setShowModal(true);
    } catch (error) {
      console.error("Error loading article:", error);
    }
  };

  return (
    <div className="container xxl my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Articles</h2>
        <button className="btn btn-primary" onClick={handleOpen}>
          Create Article
        </button>
      </div>

      <ArticleTable
        articles={articles}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />

      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block" }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingId ? "Update Article" : "Create New Article"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleClose}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="image" className="form-label">
                      Image Link
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="image"
                      value={formData.image}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">
                      Price
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      className="form-control"
                      id="price"
                      value={formData.price}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="quantity" className="form-label">
                      Quantity
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="category" className="form-label">
                      Category
                    </label>
                    <select
                      id="category"
                      className="form-select"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      {Object.entries(CategoryType).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className="btn btn-success w-100">
                    {editingId ? "Update" : "Create"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPage;
