export type Recipe = {
    id: number,
    name: string, 
    difficulty: string,
    cuisine: string
    mealType: string[],
    image: string
}

export type RecipeSearchResponse = {
    recipes: Recipe[];
    total: number;
    skip: number;
    limit: number;
}

