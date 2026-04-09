import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function TodoList() {
    
  let  [todos , setTodo] = useState([{task: "Sample Task" , id: uuidv4() , isDone : false}]);
  let [newTodo , setNewTodo] = useState("")

  let addNewTask = () => {
   setTodo((prevTodos)=>{
    return [...todos , {task : newTodo , id : uuidv4() , isDone : false}]
   })
   setNewTodo(" ")
  }

  let updateTodoValue = (event)=> {
   setNewTodo(event.target.value)
  }
  let deleteTodo = (id) =>{
    
    setTodo ((priviousTodo)=>todos.filter((priviousTodo) => priviousTodo.id != id))
    

  }
  let MarksAllAreDome = () =>{
  setTodo((prevTodos) => (
        prevTodos.map((todo)=>{
          return{
              ...todo,
            //   task : todo.task.toUpperCase()
            isDone : true,
            }
        })
        
  ))
}

let MarksAsDone = (id) =>{
    setTodo((prevTasks) =>(
        prevTasks.map((todo) =>{
            if (todo.id == id) {
                return{
                    ...todo,
                    // task : todo.task.toUpperCase(),
                    isDone : true,
                };
            }else {
                return todo;
            }
        })
    ))
}


    return (
        <div className="lob" >

            <input placeholder="Add Your task" value={newTodo}  onChange={updateTodoValue}/> 
            <button onClick={addNewTask}>Add Task</button>
            <br /> <br /> <br /><br /><br />
            <hr /><hr />


            <h4>Todo List</h4>
            <ul >
                {
                    todos.map((todo) =>(
                       <li key= {todo.id} >
                        <span style={todo.isDone ? { textDecorationLine: "line-through"} : {}}> {" "} {todo.task}</span>
                        &nbsp; <button onClick={() => deleteTodo(todo.id)}> Delete</button>
                        &nbsp; <button onClick={() => MarksAsDone(todo.id)}>Marks As Done</button>
                        
                        </li>
                        
                    ))
                }
            </ul>
            <button onClick={ MarksAllAreDome}> Marks All AreDome</button>
           
            
        </div>
    )
}