import style from "./App.module.css";
import Display from "./components/Display";
import Buttons from "./components/Buttons";

function App() {
  let button =['1','2','3','4','5','6','7','8','9','c','0','=','+','-','*','/']

  return (
    <>
    <div className={style.calculator}>
    <Display></Display>
    <Buttons buttons={button}></Buttons>
    </div>
    </>
  )
}

export default App
