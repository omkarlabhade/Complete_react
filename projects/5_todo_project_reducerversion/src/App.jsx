import Todoheading from "./components/Todoheading";
import Todoinput from "./components/Todoinput";
import "./App.css";
import Todoitem from "./components/Todoitem";
import ErrorMessage from "./components/errormessage";
import {TodoReducerContextProvider} from "./store/TodoContext";

function App(){
  
  return (
    <TodoReducerContextProvider>
  <center className="Todo-container">
      <Todoheading></Todoheading>
      <Todoinput></Todoinput>
      <ErrorMessage ></ErrorMessage>
    <Todoitem></Todoitem>
  </center>
  </TodoReducerContextProvider>
  );
}
export default App;
