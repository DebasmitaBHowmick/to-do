import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState= {
    todos: JSON.parse(localStorage.getItem("todos")) || []
};

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action)=> {
            const todo ={
                id: nanoid(),
                text: action.payload,
                completed: false
            }
            state.todos.push(todo)
        },
        removeTodo: (state,action) =>{
            state.todos = state.todos.filter((todo)=> (
                todo.id !== action.payload
            ))
        },
        editTodo : (state, action)=> {
            const {id, text}= action.payload;
            const todo = state.todos.find((item)=> item.id === id)
            if (todo) {
                todo.text = text
            }
        },
        updateToggle : (state, action)=>{
            const todo = state.todos.find((item)=> item.id === action.payload)
            if(todo){
                todo.completed = !todo.completed
            }
        }      
    }
    
})
export const {addTodo, removeTodo, editTodo, updateToggle} = todoSlice.actions
export default todoSlice.reducer
