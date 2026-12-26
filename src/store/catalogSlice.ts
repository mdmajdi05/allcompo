import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductSortOption } from "@/data/catalog-feed";

export type ProductViewMode = "cards" | "table";

export interface CatalogUiState {
  viewMode: ProductViewMode;
  sortBy: ProductSortOption;
  recentSearches: string[];
}

const initialState: CatalogUiState = {
  viewMode: "cards",
  sortBy: "relevance",
  recentSearches: [],
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    setViewMode(state, action: PayloadAction<ProductViewMode>) {
      state.viewMode = action.payload;
    },
    setSortBy(state, action: PayloadAction<ProductSortOption>) {
      state.sortBy = action.payload;
    },
    addRecentSearch(state, action: PayloadAction<string>) {
      const normalized = action.payload.trim();
      if (!normalized) return;
      state.recentSearches = [
        normalized,
        ...state.recentSearches.filter((q) => q.toLowerCase() !== normalized.toLowerCase()),
      ].slice(0, 8);
    },
    resetCatalogPreferences(state) {
      state.sortBy = "relevance";
    },
  },
});

export const { setViewMode, setSortBy, addRecentSearch, resetCatalogPreferences } =
  catalogSlice.actions;

export default catalogSlice.reducer;
