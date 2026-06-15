import Todoheading from "./components/Todoheading";
import Todoinput from "./components/Todoinput";
import Tododata from "./components/Tododata";
import Tododata2 from "./components/Tododata2";
import "./App.css";
function App(){
  return <center className="Todo-container">
      <Todoheading></Todoheading>
      <Todoinput></Todoinput>
      <Tododata></Tododata>
      <Tododata2></Tododata2>
  </center>
}
export default App;