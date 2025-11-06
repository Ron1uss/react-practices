import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [
    { id: 1, text: "Пример задачи 1" },
    { id: 2, text: "Пример задачи 2" }
  ],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload); // payload = { id, text }
    },
    removeTodo: (state, action) => {
      return state.filter(todo => todo.id !== action.payload); // payload = id
    }
  }
});

export const { addTodo, removeTodo } = todoSlice.actions;
export const todoReducer = todoSlice.reducer;
