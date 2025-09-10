import { useEffect, useState } from "react";
import { useDispatch } from 'react-redux';
import { addTodo } from "../redux/app/Features/todoSlice";

const AddTodo = () => {

const [input, setInput] = useState( JSON.parse(localStorage.getItem("input"))|| "");
const dispatch = useDispatch();

const handleSubmit =(e)=> {
    e.preventDefault();

    dispatch(addTodo (input));
    
    setInput('')
    console.log(input)
};

useEffect(()=> {
  localStorage.setItem("input", JSON.stringify(input))
}, [input])

  return (
    <div className="my-12 p-4 bg-white rounded-lg shadow-md">
      <form className="max-w-sm mx-auto" onSubmit={handleSubmit}>
        <div className="mb-5">

    <input value={input} onChange={(e)=> setInput(e.target.value)} type="text" id="to-do" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Add your tasks" autoComplete="off" required />
  </div>
  
 
  <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add</button>
</form>
    </div>
  )
}

export default AddTodo
