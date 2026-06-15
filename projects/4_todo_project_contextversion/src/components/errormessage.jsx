import { TodoContext } from "../store/TodoContext";
import { useContext } from "react";
const ErrorMessage=()=>{
   const tododata = useContext(TodoContext);
   return <>{tododata.length === 0 && <p>Enjoy your Day</p>}</> 
}
export default ErrorMessage
