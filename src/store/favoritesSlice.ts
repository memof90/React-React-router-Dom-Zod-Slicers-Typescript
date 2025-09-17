import type { StateCreator } from "zustand";
import type { RecipeById } from "../types";
import { getState } from "./useAppStore";

export type FavoritesSliceType = {
  favorites: RecipeById[];
  handleClickFavorites: (recipe: RecipeById) => void;
  isFavoriteExist: (id: RecipeById["idDrink"]) => boolean;
  loadFormLocalStorage: () => void;
};

export const createFavoritesSlice: StateCreator<FavoritesSliceType> = (
  set,
  get
) => ({
  favorites: [],
  handleClickFavorites: (recipe) => {
    if (get().isFavoriteExist(recipe.idDrink)) {
      set((state) => ({
        favorites: [
          ...state.favorites.filter(
            (favorite) => favorite.idDrink !== recipe.idDrink
          ),
        ],
      }));
      getState().showNotification({
        text: "Removed Of Favorites!",
        error: false,
      });
    } else {
      set((state) => ({
        favorites: [...state.favorites, recipe],
      }));
       getState().showNotification({
        text: "Added To Favorites!",
        error: false,
      });
    }
    getState().closeModal();
    localStorage.setItem("favorites", JSON.stringify(get().favorites));
  },
  isFavoriteExist: (id) => {
    return get().favorites.some((favorite) => favorite.idDrink === id);
  },
  loadFormLocalStorage: () => {
    const storageFavorites = localStorage.getItem("favorites");
    if (storageFavorites) {
      set({
        favorites: JSON.parse(storageFavorites),
      });
    }
  },
});
