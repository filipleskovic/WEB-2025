import "bootstrap/dist/css/bootstrap.min.css";
import { parseCategory } from "../../parses/CategoryParser";
import { useState } from "react";
import {
  getCartByUserId,
  createCart,
  createCartArticle,
} from "../../Api/axios";
import { auth } from "../../firebase";

export default function ArticleCard({ article }) {
  const isOutOfStock = article.quantity < 1;
  const [showModal, setShowModal] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        alert("You must be logged in to add items to the cart.");
        return;
      }

      let cart = await getCartByUserId(user.uid);

      await createCartArticle({
        cartId: cart.id,
        articleId: article.id,
        quantity: quantity,
      });

      alert(`Dodano ${quantity} artikala: ${article.name}`);
      setShowModal(false);
      setQuantity(1);
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add item to cart.");
    }
  };

  return (
    <div className="card m-3" style={{ width: "18rem" }}>
      <div
        style={{
          width: "100%",
          height: "200px",
          overflow: "hidden",
        }}
      >
        <img
          className="card-img-top"
          src={article.image}
          alt={article.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <div className="card-body">
        <h5 className="card-title">{article.name}</h5>
      </div>
      <ul className="list-group list-group-flush">
        <li className="list-group-item">{parseCategory(article.category)}</li>
        <li className="list-group-item">Quantity: {article.quantity}</li>
        <li className="list-group-item">Price: {article.price}</li>
      </ul>
      <div className="card-body text-center">
        <button
          className="btn btn-primary w-100"
          disabled={isOutOfStock}
          onClick={() => setShowModal(true)}
        >
          Add To Cart
        </button>
      </div>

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
                <h5 className="modal-title">Select Quantity</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  max={article.quantity}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Math.min(
                        Math.max(1, parseInt(e.target.value) || 1),
                        article.quantity
                      )
                    )
                  }
                />
                <small className="text-muted">
                  Max available: {article.quantity}
                </small>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleAddToCart}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
