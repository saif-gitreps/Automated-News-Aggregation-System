import cron from "node-cron";
import axios from "axios";
import NewsArticle from "../models/newsArticle.model.js";

const NEWS_API_URL = "https://newsdata.io/api/1/latest";

export const fetchAndStoreNews = async () => {
   try {
      const response = await axios.get(NEWS_API_URL, {
         params: {
            apikey: process.env.NEWS_ARTICLE_API_KEY,
         },
      });

      const articles = response.data.results;

      if (!articles || articles.length === 0) {
         console.log("No new articles found.");
         return;
      }

      for (const article of articles) {
         await NewsArticle.findOneAndUpdate(
            { article_id: article.article_id },
            {
               $set: {
                  ...article,
                  fetched_at: new Date(),
                  source: {
                     id: article.source_id,
                     name: article.source_name,
                     priority: article.source_priority,
                     url: article.source_url,
                     icon: article.source_icon,
                  },
               },
            },
            { upsert: true, returnDocument: true },
         );
      }
   } catch (error) {
      console.error("Error fetching news:", error.message);
   }
};

cron.schedule("0 */6 * * *", async () => {
   await fetchAndStoreNews();
});
