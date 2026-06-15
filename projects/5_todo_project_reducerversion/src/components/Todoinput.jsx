import { useState } from "react";
import { MdNoteAdd } from "react-icons/md"
import { useContext } from "react";
import { TodoContext } from "../store/TodoContext";

function Todoinput(){
   const {onkeydownhandler} = useContext(TodoContext);

   const [getTodoName,setTodoName]=useState("");
   const [getTodoDate ,setTodoDate]=useState("");

   let handleTodoName=(event)=>{
      setTodoName(event.target.value)
   }

   let handleTodoDate=(event)=>{
      setTodoDate(event.target.value)
   }

   let handleTodobutton=()=>{
    onkeydownhandler(getTodoName,getTodoDate);
    setTodoName("");
    setTodoDate("");

   }

return <div className="container Todo-css">
        <div className="row">
          <div className="col col-6">
            <input type="text" placeholder="Enter Todo Here" value={getTodoName} onChange={handleTodoName}></input>
          </div>
          <div className="col col-4">
          <input type="date" name="date-todo" id="date" value={getTodoDate} onChange={handleTodoDate} />
          </div>
          <div className="col col-2">
          <button type="btn " className="btn btn-success btn-ex" onClick={ handleTodobutton}><MdNoteAdd />
          </button>
          </div>
        </div>
        </div>
}
export default Todoinput;
