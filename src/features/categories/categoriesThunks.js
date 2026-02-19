import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCategories } from "../../api/categories.api";

export const loadCategories = createAsyncThunk(
  "categories/load",
  async (params) => {
    return await fetchCategories(params);
  }
);
