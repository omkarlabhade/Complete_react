import { useSelector } from "react-redux";
import counterstore from "../store";

const Content=()=>{

    const {counterVal} =useSelector(counterstore=>counterstore.counter
    )
    return<>
    <p class="fs-5 mb-4">
             Current Counter Value is : {counterVal}
    </p>
    </>
}
export default Content;