import { createSlice } from "@reduxjs/toolkit";
import { loadCategories } from "./categoriesThunks";

const initialState = {
  data: [],
  page: 1,
  totalPages: 1,
  search: "",
  filter: "all",
  viewAll: false,
  loading: false,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,

  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },

    setSearch(state, action) {
      state.search = action.payload;
      state.page = 1;
    },

    setFilter(state, action) {
      state.filter = action.payload;
      state.page = 1;
    },

    setViewAll(state, action) {
      state.viewAll = action.payload;
      state.page = 1;
    },

    resetState() {
      return initialState;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loadCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(loadCategories.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setPage, setSearch, setFilter, setViewAll, resetState } =
  categoriesSlice.actions;

export default categoriesSlice.reducer;
