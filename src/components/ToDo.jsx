import { useEffect, useState } from "react";
import ToDoItem from "./ToDoItem";
import "./toDo.css"
import ToDoInput from "./ToDoInput";

var toDoList = []

function ToDo(){

    const Status = {
  PENDING: "orange",
  IN_PROGRESS: "dodgerblue",
  DONE: "limegreen"
};

useEffect(() => {
 
}, []);
    
    const [toDos,setToDos] = useState(toDoList)
     const [selectedIndex, setSelectedIndex] = useState(null);
     const [popUpStatus,setPopUpStatus] = useState(false)
    function addNewToDo(name,date){

      console.log(name,date)
       setPopUpStatus(false)
       
       
          
        setToDos([...toDos,[name,Status.PENDING,date]]);
        
    }

    function inputPopUP(){
       setPopUpStatus(true && !popUpStatus)
    }

   

    function updateStatus(newStatus) {

    const updated = [...toDos];
    updated[selectedIndex][1] = newStatus;

    setToDos(updated);
    setSelectedIndex(null); // close popup
  }

  function remove(){
      const updated = [];
      for( var i = 0;i<toDoList.length;i++){
           if(i != selectedIndex){
               updated.push(toDoList[i])
           }
      }

      setToDos(updated)
      setSelectedIndex(null); 
      window.alert("ToDo deleted"

      )
  }


  setTimeout(() => {
      let now = new Date();
      console.log(now)
      if(now.getHours() == 23 && now.getMinutes() == 11){
         var tempToDo = []
        for(var item in toDoList){
          var tempItem = item 
            tempItem[1] = Status.PENDING
          tempToDo.push(tempItem)
        }

        setToDos(tempToDo)
      }

},2000);

  




    return (<>
    <div className="container">
    <div className="header">To Do List</div>
    
    <div className="todo-list"
    >

        {toDos.map((item,ind)=>{
          

          return  <div onClick={() => setSelectedIndex(ind)}><ToDoItem name = {item[0]} status = {item[1]} date = {item[2]} /></div>
        })}
        
      
      
    </div>

     <button class="fab" onClick={inputPopUP}>+</button>

       {/* Popup */}
      {selectedIndex !== null && (
        <div className="popup">
          <div className="popup-content">
            <h3>Update Status</h3>
            <button onClick={() => updateStatus(Status.PENDING)}>Pending🟡 </button>
            <button onClick={() => updateStatus(Status.IN_PROGRESS)}>In Progress 🫂 </button>
            <button onClick={() => updateStatus(Status.DONE)}>Done 🟢👍</button>
            <button onClick={remove}>Delete☠️</button>
            <button onClick={() => setSelectedIndex(null)}>Cancel</button>
          </div>
        </div>
      )}

     <div className="absolute"> {popUpStatus && <ToDoInput onClickAdd = {addNewToDo}/>}</div>
  </div>
    </>)
}


export default ToDo