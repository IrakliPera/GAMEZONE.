import { useState } from "react";

export function useCatalogFilters() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  };
}
