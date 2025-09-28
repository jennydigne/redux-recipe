import '../App.css';
import { useState } from "react";
import { useSearchRecipesQuery } from "../features/recipes/recipesApi";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { LuCookingPot } from "react-icons/lu";
import type { AppDispatch, RootState } from "../app/store";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite, clearFavorites } from "../features/favorites/favoritesSlice";
import { useDebounce } from "../hooks/useDebounce";
import { Link } from "react-router-dom";

function Home() {
    const [query, setQuery] = useState("pasta");
    const debouncedQuery = useDebounce(query, 500);
    const { data, error, isFetching } = useSearchRecipesQuery(debouncedQuery);
    const dispatch = useDispatch<AppDispatch>();
    const favorites = useSelector((state: RootState) => state.favorites.items);

    return (
        <div id="home">
            <h1 id="home-header">Recipe explorer <LuCookingPot /></h1>
                <input
                    id="search"
                    aria-label="search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            {error ? (
                <p>Oh no, there was an error</p>
            ) : isFetching ? (
                <p>Loading...</p>
            ) : data ? (
                data.recipes.length === 0 ? (
                    <p>No recipes matched your search</p>
                ) : (
                    <div id="recipes">
                        <ul>
                            {data.recipes.map((recipe) => {
                                const isFav = favorites.some((f) => f.id === recipe.id);
                                return (
                                    <li key={recipe.id}>
                                        <Link className='link' to={`/recipes/${recipe.id}`}>{recipe.name}</Link>
                                        {isFav ? (
                                            <button className="favorite-btn"
                                                onClick={() => dispatch(removeFavorite(recipe.id))}>
                                                <FaHeart />
                                            </button>
                                        ) : (
                                            <button className="favorite-btn"
                                                onClick={() =>
                                                    dispatch(addFavorite({ id: recipe.id, name: recipe.name }))
                                                }
                                            >
                                                <FaRegHeart />
                                            </button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                )
            ) : null}

            <div id="favorites">
                <h2 id='favorites-heading'>Favorites ({favorites.length})</h2>
                <button onClick={() => dispatch(clearFavorites())}>Clear all</button>
                <ul>
                    {favorites.map((fav) => (
                        <li key={fav.id}>
                            <Link className='link' to={`/recipes/${fav.id}`}>{fav.name}</Link>
                            <button className="favorite-btn"
                                onClick={() => dispatch(removeFavorite(fav.id))}>
                                <FaHeart />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Home;

