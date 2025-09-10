
import { useSelector } from 'react-redux';
import './App.css';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import { useEffect } from 'react';
import Header from './components/Header';



function App() {
const todos = useSelector(state => state.todo.todos);

useEffect(() => {localStorage.setItem("todos", JSON.stringify(todos));}, [todos])


  return (
    <div className="App">
      <Header/>
      <main>
        <AddTodo />
      <TodoList/>
      </main>
      
     
    </div>
  );
}

export default App;
