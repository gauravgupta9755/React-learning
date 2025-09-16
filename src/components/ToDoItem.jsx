
import { useState } from 'react'
import './todoItem.css'





function ToDoItem({name,status,date}){


    // const [statusFlag,setStatusFlag] = useState(status)
    
    
     console.log(name,status)
    return (<>
    
    <div class="todo-card">
    <span class="todo-text">{name}</span>
    <span className='todo-text'>{date}</span>
    <div class="status-circle pending" style={{backgroundColor:status}}/>
    </div>

    
    </>)
}

export default ToDoItem