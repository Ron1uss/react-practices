import {configureStore} from '@reduxjs/toolkit';
import { songsReducer, addSong, removeSong } from './slices/songsSlice';
import { moviesReducer, addMovie, removeMovie } from './slices/moviesSlice';
import { todoReducer } from './slices/todoSlice';
import { reset } from './actions';

// export const reset = createAction('app/reset');

// const moviesSlice = createSlice({
//     name: "movies",
//     initialState: [],
//     reducers: {
//         addMovie: (state, action) => {
//             state.push(action.payload);
//         },
//         removeMovie: (state, action) => {
//             const index = state.indexOf(action.payload);
//             state.splice(index, 1);
//         }
//     },
//     extraReducers: (builder) => {
//         builder.addCase(reset, () => {
//             return []
//         })
//     }
// });

// const songsSlice = createSlice({
//     name: "songs",
//     initialState: [],
//     reducers: {
//         addSong: (state, action) => {
//             state.push(action.payload);
//         },
//         removeSong: (state, action) => {
//             const index = state.indexOf(action.payload);
//             state.splice(index, 1);
//         }
//     },
//     extraReducers: (builder) => {
//         builder.addCase(reset, () => {
//             return []
//         })
//     }
// });

const store = configureStore({
    reducer: {
        songs: songsReducer,
        movies: moviesReducer,
        todo: todoReducer
    }
});

export {store, reset, addMovie, addSong, removeMovie, removeSong};
// export const {addSong, removeSong} = songsSlice.actions;
// export const {addMovie, removeMovie} = moviesSlice.actions
