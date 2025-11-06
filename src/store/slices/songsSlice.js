import { createSlice } from "@reduxjs/toolkit";
import { reset } from "../actions";

const songsSlice = createSlice({
    name: "songs",
    initialState: [],
    reducers: {
        addSong: (state, action) => {
            state.push(action.payload);
        },
        removeSong: (state, action) => {
            const index = state.indexOf(action.payload);
            state.splice(index, 1);
        }
    },
    extraReducers: (builder) => {
        builder.addCase(reset, () => {
            return []
        })
    }
});

// const store = configureStore({
//     reducer: {
//         songs: songsSlice.reducer,
//         movies: moviesSlice.reducer
//     }
// });

// export {store};
export const {addSong, removeSong} = songsSlice.actions;
export const songsReducer = songsSlice.reducer;
