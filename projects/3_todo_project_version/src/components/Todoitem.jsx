import Todoitems from "./TodoItems";
const Todoitem =({Tododata ,onDeleteclick})=>{
    return (<> {Tododata.map ( items=>
      <Todoitems key={items.id} TodoName={items.TodoName} Tododate={items.Tododate} onDeleteclick={onDeleteclick} > </Todoitems>
      )}</>)
}
export default Todoitem;
import { MdOutlineDelete } from "react-icons/md";