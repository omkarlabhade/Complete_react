import style from "../App.module.css";
const Buttons=({buttons})=>{
    return(<>
        <center>
        {buttons.map(items=><button  className={style.button}>{items}</button>)}
        </center>
    </>)
}
export default Buttons;