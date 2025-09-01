import { createSlice, nanoid } from "@reduxjs/toolkit";

// Initial state (corrected spelling)
const initialState = {
  todos: [{ id: 1, text: "Hello world" }]
};

export const todoSlice = createSlice({
  name: 'todo',
  initialState, // fixed spelling
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload
      };
      state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload); // fixed typo
    }
  }
});

// Export actions
export const { addTodo, removeTodo } = todoSlice.actions;

// Export reducer
export default todoSlice.reducer;
