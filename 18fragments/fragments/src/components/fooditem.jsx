import { useState } from "react";
import Item from "./item";

const FoodItem = ({ foodItem }) => {

  let [addfooditems,setfoodactive]=useState([]);
 
 let onBuybutton=(item ,event)=>{
   let newfooditems=[...addfooditems,item]
   setfoodactive(newfooditems);
   console.log(`you order a ${item}`)
   console.log(newfooditems)
 }

  return (
    <ul className="list-group">
      {foodItem.map((item, index) => (
        <Item key={index} foodItem={item} bought={addfooditems.includes(item)}  
        eventonclick={(event)=>onBuybutton(item ,event)} />
        
      ))}
    </ul>
  );
};

export default FoodItem;