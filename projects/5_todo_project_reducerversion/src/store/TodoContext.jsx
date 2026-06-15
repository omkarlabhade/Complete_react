import { createContext, useReducer } from "react";

export const TodoContext = createContext({
  todoreducerstate: [],
  onkeydownhandler: () => {},
  onDeleteclick: () => {},
});


const Todoreducerpure =(currenttododata,action)=>{

 let newTodoitem = currenttododata;

  if (action.Type === 'TODO_SET') {
    newTodoitem=[
      ...currenttododata ,
      { id: Date.now(), TodoName: action.Payload.getTodoName, Tododate: action.Payload.getTodoDate}
    ];
  }else if (action.Type === 'Todo_Delete') {
    newTodoitem=currenttododata.filter((item)=> item.TodoName !== action.Payload.TodoName)
  }
  return newTodoitem ;
}

export const TodoReducerContextProvider =({children})=>{
     const [todoreducerstate,tododispatch]=useReducer(Todoreducerpure,[]);
      // const [tododata,setdata]=useState([])
    
      const handlekeydown=(getTodoName,getTodoDate)=>{
          // console.log(getTodoName)
          // console.log(getTodoDate)
          // setdata([...tododata,{ id: Date.now(), TodoName: getTodoName, Tododate: getTodoDate}])
          const todosetreducer={
            Type:'TODO_SET',
            Payload:{
              getTodoName,
              getTodoDate
            }
          }
          tododispatch(todosetreducer);
      }
    
      const handleDeletekey=(TodoName)=>{
    
        const tododeletereducer={
          Type:'Todo_Delete',
          Payload:{
            TodoName
          }
        }
        tododispatch(tododeletereducer);
        // let newtododata=tododata.filter((item)=> item.TodoName !== TodoName)
        // setdata(newtododata)
      }
      return (
        <TodoContext.Provider value={
            { todoreducerstate,
            onkeydownhandler :handlekeydown,
            onDeleteclick :handleDeletekey
            }
            }>
            {children}
      </TodoContext.Provider>)

} 
