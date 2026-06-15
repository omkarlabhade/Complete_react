import { useContext } from "react";
import Todoitems from "./TodoItems";
import { TodoContext } from "../store/TodoContext";
const Todoitem =({onDeleteclick})=>{

  const Tododata = useContext(TodoContext);

    return (<> {Tododata.map ( items=>
      <Todoitems key={items.id} TodoName={items.TodoName} Tododate={items.Tododate} onDeleteclick={onDeleteclick} > </Todoitems>
      )}</>)
}
export default Todoitem;
