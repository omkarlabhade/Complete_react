import style from "../App.module.css";
function Display({displaybtn}){
return <input  id='display' value={displaybtn} className={style.display}  type="text" readOnly />
}

export default Display;