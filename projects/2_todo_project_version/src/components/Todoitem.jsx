import Todoitems from "./TodoItems";
const Todoitem =({Tododata})=>{
    return (<> {Tododata.map( items=>
      <Todoitems TodoName={items.TodoName}Tododate={items.Tododate} > </Todoitems>
      )}</>)
}
export default Todoitem;