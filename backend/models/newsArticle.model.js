import mongoose from "mongoose";

const { Schema } = mongoose;

const newsArticleSchema = new Schema(
   {
      article_id: {
         type: String,
         required: true,
         unique: true,
         index: true,
      },

      link: {
         type: String,
         required: true,
      },

      title: {
         type: String,
         required: true,
         trim: true,
      },

      description: {
         type: String,
         trim: true,
      },

      content: {
         type: String,
      },

      keywords: [
         {
            type: String,
            trim: true,
         },
      ],

      creator: [
         {
            type: String,
            trim: true,
         },
      ],

      language: {
         type: String,
         lowercase: true,
      },

      country: [
         {
            type: String,
            lowercase: true,
         },
      ],

      category: [
         {
            type: String,
            lowercase: true,
         },
      ],

      datatype: {
         type: String,
         enum: ["news", "blog", "article"],
         default: "news",
      },

      pubDate: {
         type: Date,
         required: true,
      },

      pubDateTZ: {
         type: String,
         default: "UTC",
      },

      fetched_at: {
         type: Date,
      },

      image_url: {
         type: String,
      },

      video_url: {
         type: String,
         default: null,
      },

      source: {
         id: {
            type: String,
         },
         name: {
            type: String,
         },
         priority: {
            type: Number,
         },
         url: {
            type: String,
         },
         icon: {
            type: String,
         },
      },

      sentiment: {
         type: String,
      },

      sentiment_stats: {
         type: Schema.Types.Mixed,
      },

      ai_tag: {
         type: String,
      },

      ai_region: {
         type: String,
      },

      ai_org: {
         type: String,
      },

      ai_summary: {
         type: String,
      },

      duplicate: {
         type: Boolean,
         default: false,
      },
   },
   {
      timestamps: true,
   },
);

export default mongoose.model("NewsArticle", newsArticleSchema);
