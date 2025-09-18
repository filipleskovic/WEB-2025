import "bootstrap/dist/css/bootstrap.min.css";

import ArticleCard from "./ArticleCard";

export default function CardBody({ articles }) {
  return (
    <div className="d-flex flex-wrap gap-3">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
