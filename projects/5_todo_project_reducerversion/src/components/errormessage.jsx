import { TodoContext } from "../store/TodoContext";
import { useContext } from "react";
const ErrorMessage=()=>{

   const {todoreducerstate} = useContext(TodoContext);
   return <>{todoreducerstate.length === 0 && <p>Enjoy your Day</p>}</> 
}
export default ErrorMessage
