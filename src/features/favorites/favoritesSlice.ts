import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

type Favorite = {
    id: number,
    name: string
}

interface FavoritesState {
    items: Favorite[]
}

const initialState: FavoritesState = {
    items: [],
}

export const favoriteSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<Favorite>) => {
            if (!state.items.some(item => item.id === action.payload.id)) {
                state.items.push(action.payload);
            }
        },
        removeFavorite: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.id !== action.payload)
        },
        clearFavorites: (state) => {
            state.items = []
        }
    }
})

export const { addFavorite, removeFavorite, clearFavorites } = favoriteSlice.actions
export default favoriteSlice.reducer

