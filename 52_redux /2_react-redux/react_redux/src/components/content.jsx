import { useSelector } from "react-redux";
import counterstore from "../store";

const Content=()=>{

    const currentValue =useSelector(counterstore=>counterstore.counter
    )
    return<>
    <p class="fs-5 mb-4">
             Current Counter Value is : {currentValue}
    </p>
    </>
}
export default Content;