
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, editTodo, updateToggle} from "../redux/app/Features/todoSlice"
import { useState } from 'react';
import UseTitle from './../hooks/UseTitle';


const TodoList = () => {
UseTitle("Home")

  const dispatch = useDispatch()
  const [edit, setEdit] = useState(null);
  const todos = useSelector(state => state.todo.todos)
  const [todoMsg, setTodoMsg] = useState("")
  

const handleEdit = (id, text) => {
    setEdit(id);
    setTodoMsg(text);
  };

const handleToggle= (id)=> {
  dispatch(updateToggle(id))
}

 const handleSave = (id) => {
    dispatch(editTodo({ id, text: todoMsg }));
    setEdit(null);
    setTodoMsg("");
  };

  
  return (
    <div >
      {todos.map((todo)=> (
        <li className= {`my-3 flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${todo.completed ? `bg-purple-300 text-black` : `bg-green-300 text-black`}`}
        key= {todo.id}>
      <input type= "checkbox" className="cursor-pointer" checked={todo.completed} onChange={()=>handleToggle(todo.id)} />
    <input
              type="text"
              className={`border outline-none w-full bg-transparent rounded-lg ${
                  todo.id ? "border-black/10 px-2" : "border-transparent"
              } ${todo.completed ? "line-through" : ""}`}

              name="todo"
              value={edit === todo.id ? todoMsg : todo.text}
              onChange={(e) => setTodoMsg(e.target.value)}
              readOnly={!todo.id}
          />


        {edit === todo.id ? (
          <button onClick={() => handleSave(todo.id)}>📁</button>
        ) : (
          <button  disabled={todo.completed} onClick={() => handleEdit(todo.id, todo.text)}>✏️</button>
        ) }
     <button className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900" onClick={() => dispatch(removeTodo(todo.id))}>X</button>
     </li>
      ))}
      
    </div>
  )
}

export default TodoList
