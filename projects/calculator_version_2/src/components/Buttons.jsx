import style from "../App.module.css";
const Buttons=({buttons, onclickonbtn,index})=>{
    return(<>
        <center>
        {buttons.map( (items,index)=><button  onClick={()=>{onclickonbtn(items)}}key={index} className={style.button}>{items}</button>)}
        </center>
    </>)
}
export default Buttons;