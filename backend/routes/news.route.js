import express from "express";
import { fetchNewsArticles } from "../services/newsArticles.service";

const router = express.Router();

router.get("/", fetchNewsArticles);

export default router;
