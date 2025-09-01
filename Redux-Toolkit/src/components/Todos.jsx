import React from 'react'
import { useDispatch, useSelector ,  } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'

function Todos() {
     const todos= useSelector(state=> state.todos)
     const dispatch = useDispatch()



  return (  
    <>
    <ul>{todos.map((todo)=> ( <li
     
      key={todo.id}>
        <div>{todo.text}</div>
        <button style={{background:"blue"}}
        onClick={()=> dispatch(removeTodo(todo.id))}
        >Delete
         </button>
        </li>
    ))}
        </ul>
    </>
  )
}

export default Todos