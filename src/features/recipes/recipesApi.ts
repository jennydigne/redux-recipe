import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RecipeSearchResponse, Recipe } from "../../types/recipe";

export const recipesApi = createApi({
    reducerPath: 'recipesApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
    endpoints: (builder) => ({
        searchRecipes: builder.query<RecipeSearchResponse, string>({
            query: (q: string) => `recipes/search?q=${q}`,
        }),
        getRecipeById: builder.query<Recipe, number>({
            query: (id: number) => `recipes/${id}`,
        })
    })
})

export const { useSearchRecipesQuery, useGetRecipeByIdQuery } = recipesApi

