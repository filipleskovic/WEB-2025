import { useEffect, useState } from "react";
import { getCartByUserId } from "../Api/axios.jsx";

export default function CartPage({ userId }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    </div>
  );
}
