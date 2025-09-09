import type { StateCreator } from "zustand";
import {
  getCategories,
  getRecipeById,
  getRecipies,
} from "../services/RecipieService";
import type {
  Categories,
  Drink,
  Drinks,
  RecipeById,
  SearchFilter,
} from "../types";

export type RecipesSliceType = {
  categories: Categories;
  drinks: Drinks;
  selectedRecipie: RecipeById;
  modal: boolean;
  fetchCategories: () => Promise<void>;
  searchRecipies: (searchFilters: SearchFilter) => Promise<void>;
  selectRecipe: (id: Drink["idDrink"]) => Promise<void>;
  closeModal: () => void
};

export const createRecipesSlice: StateCreator<RecipesSliceType> = (set) => ({
  categories: {
    drinks: [],
  },
  drinks: {
    drinks: [],
  },
  selectedRecipie: {} as RecipeById,
  fetchCategories: async () => {
    const categories = await getCategories();
    set({
      categories,
    });
  },
  searchRecipies: async (searchFilters) => {
    const drinks = await getRecipies(searchFilters);
    set({
      drinks,
    });
  },
  modal: false,
  selectRecipe: async (id) => {
    console.log(id);
    const selectedRecipie = await getRecipeById(id);
    set({
      selectedRecipie,
      modal: true
    });
  },
  closeModal: async () => {
    set({
      modal: false,
      selectedRecipie: {} as RecipeById
    })
  }
});
