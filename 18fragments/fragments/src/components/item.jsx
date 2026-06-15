const Item = ({foodItem ,bought,eventonclick})=>{

 return <> <li className= {` list-group-item ${  bought&& "active"}`}> {foodItem} <button className="btn btn-secondary float-sm-end" onClick={eventonclick}
> buy
     </button></li>
 </>
}
export default Item;
