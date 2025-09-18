import "bootstrap/dist/css/bootstrap.min.css";
import styles from "../../CSS/ArticleTable.module.css";

export default function ArticleTable({ articles, onDelete, onUpdate }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr className="table-primary">
          <th>Img</th>
          <th>Id</th>
          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {articles.map((article) => (
          <tr key={article.id}>
            <td>
              <img
                className={styles.imageRow}
                src={article.image}
                alt={article.name}
              />
            </td>
            <td>{article.id}</td>
            <td>{article.name}</td>
            <td>{article.category}</td>
            <td>{article.price}</td>
            <td>{article.quantity}</td>
            <td>
              <button
                className="btn btn-danger btn-sm me-2"
                onClick={() => onDelete(parseInt(article.id))}
              >
                Delete
              </button>
              <button
                className="btn btn-warning btn-sm"
                onClick={() => onUpdate(article)}
              >
                Update
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
