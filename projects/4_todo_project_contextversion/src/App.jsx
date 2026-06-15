import Todoheading from "./components/Todoheading";
import Todoinput from "./components/Todoinput";
import "./App.css";
import Todoitem from "./components/Todoitem";
import ErrorMessage from "./components/errormessage";
import { useState } from "react";
import { TodoContext } from "./store/TodoContext";
function App(){
  
  const [tododata,setdata]=useState([])

  const handlekeydown=(getTodoName,getTodoDate)=>{
      console.log(getTodoName)
      console.log(getTodoDate)
      setdata([...tododata,{ id: Date.now(), TodoName: getTodoName, Tododate: getTodoDate}])
      
  }

  const handleDeletekey=(TodoName)=>{
    let newtododata=tododata.filter((item)=> item.TodoName !== TodoName)
    setdata(newtododata)
  }

  

  return (
  <TodoContext.Provider value={tododata}>
  <center className="Todo-container">
      <Todoheading></Todoheading>
      <Todoinput onkeydownhandler={handlekeydown}></Todoinput>
      <ErrorMessage ></ErrorMessage>
    <Todoitem onDeleteclick={handleDeletekey}></Todoitem>
  </center>
  </TodoContext.Provider>
  );
}
export default App;
