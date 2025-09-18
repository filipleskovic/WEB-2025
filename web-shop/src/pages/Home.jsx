import { useEffect, useState } from "react";
import { getArticles } from "../Api/axios.jsx";
import ArticleTable from "../components/articles/ArticleTable";
import CardBody from "../components/articles/CardBody";

function App() {
  const [articles, setArticles] = useState([]);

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

  return (
    <div>
      <CardBody articles={articles} />
    </div>
  );
}

export default App;
