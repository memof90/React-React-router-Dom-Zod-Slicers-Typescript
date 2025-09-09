import type z from "zod";
import type { CategoriesAPIResponseShema, DrinkAPIResponse, DrinksAPIResponse, RecipeAPIResponseSchema, SearchFilterShema } from "../shemas/recipes-shema";

export type Categories = z.infer<typeof CategoriesAPIResponseShema>
export type SearchFilter = z.infer<typeof SearchFilterShema>
export type Drinks = z.infer<typeof DrinksAPIResponse>
export type Drink = z.infer<typeof DrinkAPIResponse>
export type RecipeById = z.infer<typeof RecipeAPIResponseSchema>