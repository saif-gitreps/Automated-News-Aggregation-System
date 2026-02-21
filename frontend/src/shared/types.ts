export type Language = "en" | "fr" | "nl";
export type DataType = "news" | "blog" | "press" | "podcast";

export interface Article {
   _id: string;
   title: string;
   description?: string;
   content?: string;
   creator?: string[];
   pubDate: string;
   language?: string;
   country?: string[];
   category?: string[];
   datatype?: string;
   source?: {
      id?: string;
      name?: string;
      priority?: number;
      url?: string;
      icon?: string;
   };
}

export interface NewsFilters {
   startDate?: string;
   endDate?: string;
   creator?: string;
   language?: Language | "";
   country?: string;
   category?: string[];
   datatype?: DataType | "";
   page: number;
   limit: number;
}

export interface NewsResponse {
   total: number;
   page: number;
   totalPages: number;
   results: Article[];
}
