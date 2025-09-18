import { useEffect, useState } from "react";
import { getArticles } from "../Api/axios.jsx";
import ArticleTable from "../components/articles/ArticleTable";
import CardBody from "../components/articles/CardBody";
import { CategoryType } from "../parses/CategoryParser.jsx";

function App() {
  const [articles, setArticles] = useState([]);
  const [filter, setFilter] = useState(0); 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getArticles(filter);
        setArticles(data);
      } catch (error) {
        console.error("Error fetching articles:", error);
      }
    };

    fetchData();
  }, [filter]);

  return (
    <div className="container mt-4">
      <div className="mb-3">
        <label className="form-label me-2">Filter by Category:</label>
        <select
          className="form-select w-auto d-inline-block"
          value={filter}
          onChange={(e) => setFilter(Number(e.target.value))}
        >
          {Object.entries(CategoryType).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <CardBody articles={articles} />
    </div>
  );
}

export default App;
