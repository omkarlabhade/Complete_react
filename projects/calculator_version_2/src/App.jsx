import style from "./App.module.css";
import Display from "./components/Display";
import Buttons from "./components/Buttons";
import { useState } from "react";

function App() {
  let button =['1','2','3','4','5','6','7','8','9','c','0','=','+','-','*','/']
  
  let [buttonelement,setbutton]=useState([])

  let btnonclick=(buttontext)=>{
      console.log(buttontext)

      if (buttontext === 'c') { 
        setbutton(""); 
      }
      else if (buttontext === '=') {
        let result = eval(buttonelement);
        setbutton(result)
      }
      else{
        let calvalue = buttonelement + buttontext
        setbutton(calvalue)
      }
  }

  return (
    <>
    <div className={style.calculator}>
    <Display displaybtn={buttonelement}></Display>
    <Buttons buttons={button} onclickonbtn={btnonclick} index={button.index}></Buttons>
    </div>
    </>
  )
}

export default App
