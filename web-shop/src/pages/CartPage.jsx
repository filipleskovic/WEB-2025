import { useEffect, useState } from "react";
import {
  getCartByUserId,
  updateCartArticleQuantity,
  deleteCartArticle,
  finishCart,
} from "../Api/axios.jsx";
import { useNavigate } from "react-router-dom";

export default function CartPage({ userId }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [newQuantity, setNewQuantity] = useState(1);
  const [updating, setUpdating] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCartByUserId(userId);
        setCart(data);
      } catch (err) {
        setError("Failed to load cart.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchCart();
  }, [userId]);

  const openModal = (item) => {
    setSelectedItem(item);
    setNewQuantity(item.quantity);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setNewQuantity(1);
    setShowModal(false);
  };

  const handleUpdateQuantity = async () => {
    if (!selectedItem) return;
    try {
      setUpdating(true);
      await updateCartArticleQuantity(selectedItem.id, newQuantity);

      setCart((prev) => ({
        ...prev,
        cartArticles: prev.cartArticles.map((item) =>
          item.id === selectedItem.id
            ? { ...item, quantity: newQuantity }
            : item
        ),
      }));

      closeModal();
    } catch (err) {
      console.error("Failed to update quantity", err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteArticle = async (id) => {
    try {
      await deleteCartArticle(id);
      setCart((prev) => ({
        ...prev,
        cartArticles: prev.cartArticles.filter((item) => item.id !== id),
      }));
    } catch (err) {
      console.error("Failed to delete cart article", err);
    }
  };

  const handleFinishCart = async () => {
    if (!window.confirm("Are you sure you want to finish your cart?")) return;
    try {
      await finishCart(userId);
      navigate("/");
    } catch (err) {
      console.error("Failed to finish cart", err);
      alert("Error finishing cart.");
    }
  };

  if (loading) return <div>Loading cart...</div>;
  if (error) return <div>{error}</div>;
  if (!cart || !cart.cartArticles || cart.cartArticles.length === 0)
    return <div>Your cart is empty.</div>;

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Article</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cart.cartArticles.map((item) => (
            <tr key={item.id}>
              <td>{item.article.name}</td>
              <td>{item.article.category}</td>
              <td>${item.article.price}</td>
              <td>{item.quantity}</td>
              <td>${item.quantity * item.article.price}</td>
              <td className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => openModal(item)}
                >
                  Change Quantity
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDeleteArticle(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h4>
        Total: $
        {cart.cartArticles
          .reduce((sum, item) => sum + item.quantity * item.article.price, 0)
          .toFixed(2)}
      </h4>

      <button className="btn btn-success mt-3" onClick={handleFinishCart}>
        Finish Cart
      </button>

      {showModal && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Change Quantity - {selectedItem.article.name}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                <label>
                  New Quantity (max {selectedItem.article.quantity}):
                </label>
                <input
                  type="number"
                  className="form-control mt-2"
                  value={newQuantity}
                  min={1}
                  max={selectedItem.article.quantity}
                  onChange={(e) => {
                    let val = parseInt(e.target.value);
                    if (val < 1) val = 1;
                    if (val > selectedItem.article.quantity)
                      val = selectedItem.article.quantity;
                    setNewQuantity(val);
                  }}
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleUpdateQuantity}
                  disabled={updating}
                >
                  {updating ? "Updating..." : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
