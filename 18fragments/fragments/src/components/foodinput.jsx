import styles from "../styles/FoodInput.module.css"

function FoodInput({handleonkeydown}){

return <input type="text" placeholder="Enter Food Name " className={styles.FoodInput} onKeyDown={handleonkeydown} />
}
export default FoodInput