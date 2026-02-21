import { Link } from "react-router-dom";
import type { Article } from "../shared/types";

interface NewsCardProps {
   article: Article;
}

const NewsCard = ({ article }: NewsCardProps) => {
   return (
      <Link
         to={`/news/${article._id}`}
         className="border p-4 rounded shadow hover:shadow-lg transition"
      >
         <h2 className="font-bold text-lg">{article.title}</h2>

         <p className="text-sm text-gray-600">
            {article.creator?.join(", ") || "Unknown Author"}
         </p>

         <p className="text-sm text-gray-500">
            {new Date(article.pubDate).toLocaleDateString()}
         </p>

         <p className="text-sm text-blue-600">{article.source?.name}</p>

         <p className="mt-2 text-sm">{article.description?.slice(0, 120)}...</p>
      </Link>
   );
};

export default NewsCard;
