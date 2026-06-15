import Todoheading from "./components/Todoheading";
import Todoinput from "./components/Todoinput";
import "./App.css";
import Todoitem from "./components/Todoitem";
function App(){
  let data=[{
    TodoName:'Buy Milk',
    Tododate:'4/10/2025'
  },
  {
    TodoName:'Go To College',
    Tododate:'4/10/2025'
  },
  {
    TodoName:'Complete the react upto 21',
    Tododate:'24/03/2026'
  }
  ]
  return <center className="Todo-container">
      <Todoheading></Todoheading>
      <Todoinput></Todoinput>
      <Todoitem Tododata={data}></Todoitem>
  </center>
}
export default App;