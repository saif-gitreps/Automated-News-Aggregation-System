import type { Dispatch, SetStateAction } from "react";
import type { DataType, Language, NewsFilters } from "../shared/types";

interface FilterPanelProps {
   filters: NewsFilters;
   setFilters: Dispatch<SetStateAction<NewsFilters>>;
}

const FilterPanel = ({ filters, setFilters }: FilterPanelProps) => {
   const handleChange = <K extends keyof NewsFilters>(
      field: K,
      value: NewsFilters[K],
   ) => {
      setFilters((prev) => ({
         ...prev,
         [field]: value,
         page: 1,
      }));
   };

   return (
      <div className="w-72 flex flex-col gap-6 p-4">
         <div className="flex flex-col gap-2">
            <label className="font-semibold">Start Date</label>
            <input
               type="date"
               value={filters.startDate}
               className="border p-2 rounded"
               onChange={(e) => handleChange("startDate", e.target.value)}
            />

            <label className="font-semibold mt-2">End Date</label>
            <input
               type="date"
               value={filters.endDate}
               className="border p-2 rounded"
               onChange={(e) => handleChange("endDate", e.target.value)}
            />
         </div>

         <div className="flex flex-col gap-2">
            <label className="font-semibold">Author</label>
            <input
               placeholder="Search Author"
               value={filters.creator}
               className="border p-2 rounded"
               onChange={(e) => handleChange("creator", e.target.value)}
            />
         </div>

         <div className="flex flex-col gap-2">
            <label className="font-semibold">Language</label>
            <select
               value={filters.language}
               className="border p-2 rounded"
               onChange={(e) => handleChange("language", e.target.value as Language | "")}
            >
               <option value="">All Languages</option>
               <option value="en">English</option>
               <option value="fr">French</option>
               <option value="nl">Dutch</option>
            </select>
         </div>

         <div className="flex flex-col gap-2">
            <label className="font-semibold">Country</label>
            <input
               placeholder="Country"
               value={filters.country}
               className="border p-2 rounded"
               onChange={(e) => handleChange("country", e.target.value)}
            />
         </div>

         <div className="flex flex-col gap-2">
            <label className="font-semibold">Category</label>
            <select
               multiple
               value={filters.category}
               className="border p-2 rounded h-24"
               onChange={(e) =>
                  handleChange(
                     "category",
                     Array.from(e.target.selectedOptions, (o) => o.value),
                  )
               }
            >
               <option value="business">Business</option>
               <option value="technology">Technology</option>
               <option value="sports">Sports</option>
            </select>
         </div>

         <div className="flex flex-col gap-2">
            <label className="font-semibold">Content Type</label>
            <select
               value={filters.datatype}
               className="border p-2 rounded"
               onChange={(e) => handleChange("datatype", e.target.value as DataType | "")}
            >
               <option value="">All Types</option>
               <option value="news">News</option>
               <option value="blog">Blog</option>
               <option value="press">Press Release</option>
               <option value="podcast">Podcast</option>
            </select>
         </div>
      </div>
   );
};

export default FilterPanel;
