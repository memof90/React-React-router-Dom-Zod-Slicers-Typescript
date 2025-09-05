import type z from "zod";
import type { CategoriesAPIResponseShema } from "../shemas/recipes-shema";

export type Categories = z.infer<typeof CategoriesAPIResponseShema>