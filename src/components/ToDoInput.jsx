import { useState } from "react"
import "./ToDoInput.css"

function ToDoInput({ onClickAdd }){

    const [toDo,setToDo] = useState("")
    const [date,setDate] = useState("")



    function validation(){
     if(toDo.length < 3){
        window.alert("ToDo name should be minimum 3 character")
        return
     }
     if(date.length == 0){
        window.alert("Please select a date")
        return
     }

     onClickAdd(toDo,date)



    }

    return (<>
    
    <div class="todo-form">
      <input type="text" class="todo-input" placeholder="Enter ToDo name" onChange={(e)=>{setToDo(e.target.value)}}/>
      <input type="date" class="todo-date" onChange={(e)=>{setDate(e.target.value)}}/>
      <button class="add-btn" onClick={validation}>Add</button>
    </div>

    </>)
}

export default ToDoInput

