import "./App.css";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchNews } from "./api/new";
import type { NewsFilters, NewsResponse } from "./shared/types";
import FilterPanel from "./components/FilterPanel";
import NewsCard from "./components/NewsCard";

function App() {
   const [filters, setFilters] = useState<NewsFilters>({
      startDate: "",
      endDate: "",
      creator: "",
      language: "",
      country: "",
      category: [],
      datatype: "",
      page: 1,
      limit: 10,
   });

   const { data, isLoading } = useQuery<NewsResponse>({
      queryKey: ["news", filters],
      queryFn: async () => {
         const response = await fetchNews({
            ...filters,
            category: filters.category?.join(","),
         });
         return response.data;
      },
   });

   return (
      <div className="flex gap-6">
         <FilterPanel filters={filters} setFilters={setFilters} />

         <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            {isLoading && <p>Loading...</p>}

            {data?.results.map((article) => (
               <NewsCard key={article._id} article={article} />
            ))}
         </div>
      </div>
   );
}

export default App;
