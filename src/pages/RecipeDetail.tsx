import { useParams } from "react-router-dom";
import { useGetRecipeByIdQuery } from "../features/recipes/recipesApi";
import { useNavigate } from "react-router-dom";

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const recipeId = Number(id);
    const navigate = useNavigate();

  const { data: recipe, error, isFetching } = useGetRecipeByIdQuery(recipeId);

  if (isFetching) return <p>Loading...</p>;
  if (error) return <p>Something went wrong!</p>;
  if (!recipe) return <p>No recipe found</p>;

  return (
    <div id="recipe-detail">
      <h1 id="recipe-heading">{recipe.name}</h1>
      <img src={recipe.image} alt={recipe.name} width={200} />
      <p>Cuisine: {recipe.cuisine}</p>
      <p>Difficulty: {recipe.difficulty}</p>
      <p>Meal type: {recipe.mealType.join(", ")}</p>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}
