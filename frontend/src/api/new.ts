import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API = axios.create({
   baseURL: import.meta.env.VITE_API_URL,
});

export interface NewsQueryParams {
   startDate?: string;
   endDate?: string;
   creator?: string;
   language?: string;
   country?: string;
   category?: string;
   datatype?: string;
   page?: number;
   limit?: number;
}

export const fetchNews = (params: NewsQueryParams) => {
   return API.get("/news", { params });
};

export const useNews = (filters: NewsQueryParams) => {
   return useQuery({
      queryKey: ["news", filters],
      queryFn: () => fetchNews(filters).then((res) => res.data),
   });
};
