import Todoheading from "./components/Todoheading";
import Todoinput from "./components/Todoinput";
import "./App.css";
import Todoitem from "./components/Todoitem";
import ErrorMessage from "./components/errormessage";
import { useState } from "react";
function App(){
  // let data=[{
  //   TodoName:'Buy Milk',
  //   Tododate:'4/10/2025'
  // },
  // {
  //   TodoName:'Go To College',
  //   Tododate:'4/10/2025'
  // },
  // {
  //   TodoName:'Complete the react upto 21',
  //   Tododate:'24/03/2026'
  // }
  // ]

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

  return <center className="Todo-container">
      <Todoheading></Todoheading>
      <Todoinput onkeydownhandler={handlekeydown}></Todoinput>
      {tododata.length ===0  && <ErrorMessage></ErrorMessage>}
      <Todoitem Tododata={tododata} onDeleteclick={handleDeletekey}></Todoitem>
  </center>
}
export default App;
