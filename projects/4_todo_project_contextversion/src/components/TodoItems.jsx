import { MdOutlineDelete } from "react-icons/md";

function Todoitems({TodoName,Tododate,onDeleteclick}){
 
 return <div className="container Todo-css" >

        <div className="row">
          <div className="col col-6">
          {TodoName}
          </div>
          <div className="col col-4">
          {Tododate}
          </div>
          <div className="col col-2">
          <button type="btn " className="btn btn-dark btn-ex" onClick={()=>{onDeleteclick(TodoName)}}>
            <MdOutlineDelete />
          </button>
          </div>
        </div>
        </div>

}

export default Todoitems;