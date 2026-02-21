import NewsArticle from "../models/NewsArticle.js";

export const fetchNewsArticles = async (req, res) => {
   try {
      const {
         startDate,
         endDate,
         creator,
         language,
         country,
         category,
         datatype,
         page = 1,
         limit = 10,
      } = req.query;

      const query = {};

      if (startDate || endDate) {
         query.pubDate = {};

         if (startDate) {
            query.pubDate.$gte = new Date(startDate);
         }

         if (endDate) {
            query.pubDate.$lte = new Date(endDate);
         }
      }

      if (creator) {
         query.creator = {
            $regex: creator,
            $options: "i",
         };
      }

      if (language) {
         query.language = language.toLowerCase();
      }

      if (country) {
         query.country = country.toLowerCase();
      }

      if (category) {
         const categories = category.split(",");
         query.category = { $in: categories };
      }

      if (datatype) {
         query.datatype = datatype.toLowerCase();
      }

      const skip = (Number(page) - 1) * Number(limit);

      const [articles, total] = await Promise.all([
         NewsArticle.find(query).sort({ pubDate: -1 }).skip(skip).limit(Number(limit)),

         NewsArticle.countDocuments(query),
      ]);

      res.status(200).json({
         total,
         page: Number(page),
         totalPages: Math.ceil(total / limit),
         results: articles,
      });
   } catch (error) {
      res.status(500).json({
         message: "Failed to fetch news",
         error: error.message,
      });
   }
};
