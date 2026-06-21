import { useRef } from "react";
import { useDispatch } from "react-redux";

export const Custombtn=()=>{

  const Dispatch=useDispatch();
  const inputNumber = useRef()

  const Increment =()=>{
    Dispatch({type:'Increment'})
  }

  const Decrement =()=>{
    Dispatch({type:'Decrement'})
  }
  const HandleAdd=()=>{
    console.log("HandleAdd executed")
    Dispatch({
      type:'Add',
      payload:{num: inputNumber.current.value,},
    });
    inputNumber.current.value=""
  }

  const HandleSubtract=()=>{
    console.log("HandleAdd executed")
    Dispatch({
      type:'Subtract',
      payload:{num: inputNumber.current.value,},
    });
    inputNumber.current.value=""
  }

  const Hide_Counter =()=>{
    Dispatch({type:'Privacy'})
  }

    return (
      <>
      <div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
              <button
                type="button"
                class="btn btn-outline-info btn-lg px-4 me-sm-3 fw-bold"
                onClick={Increment}
              >
                +1
              </button>
              <button type="button" class="btn btn-outline-light btn-lg px-4" onClick={Decrement}>
                -1
              </button>
              <button type="button" class="btn btn-outline-light btn-lg px-4" onClick={Hide_Counter}>
                Hide Counter
              </button>
      </div>
        
      <div class="d-grid gap-2 d-sm-flex justify-content-sm-center input-box ">
          <input type="text" ref={inputNumber} placeholder="Enter Number" className="btn-outline-info btn-lg px-4 me-sm-3 fw-bold input"/>
              <button
                type="button"
                class="btn btn-outline-info btn-lg px-4 me-sm-3 fw-bold"
                onClick={HandleAdd}
              >
                Add
              </button>
              <button type="button" class="btn btn-outline-light btn-lg px-4 me-sm-3 fw-bold" onClick={HandleSubtract}>
                Subtract
              </button>
      </div>
      </>
    );
}

