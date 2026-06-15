import React, { useState } from "react"
import FoodItem from "./components/fooditem"
import Message from "./components/errormessage"
import Container from "./components/container";
import FoodInput from "./components/foodinput";

function App1(){
  //   let fooditems =["Paneer Tikka (Grilled Cottage Cheese)",
  // "Hara Bhara Kabab (Spinach & Pea Patties)",
  // "Chicken Tikka / Malai Tikka",
  // "Vegetable Spring Rolls",
  // "French Fries / Peri Peri Fries",
  // "Chilli Paneer / Chilli Chicken (Indo-Chinese)",
  // "Tomato Basil Soup",
  // "Chicken Manchow Soup"];

  let [fooditems ,setFoodItem ]= useState(["Paneer Tikka (Grilled Cottage Cheese)",
  "Hara Bhara Kabab (Spinach & Pea Patties)",
  "Chicken Tikka / Malai Tikka",
  "Vegetable Spring Rolls",
  "French Fries / Peri Peri Fries",
  "Chilli Paneer / Chilli Chicken (Indo-Chinese)",
  "Tomato Basil Soup",])


   const eventondown=(event)=>{    
    if (event.key==="Enter"){
      let newFoodItems =event.target.value;
    console.log(newFoodItems);
      let newfooditems=[...fooditems , newFoodItems]
      setFoodItem(newfooditems);
    }
  
    }
    return <Container>
                <h2>healthy food</h2>
                <Message foodItem={fooditems}></Message>
                <FoodInput handleonkeydown={eventondown}></FoodInput>
                <FoodItem foodItem={fooditems}></FoodItem>
             </Container>
}
export default App1;
