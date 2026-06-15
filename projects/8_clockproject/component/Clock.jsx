import { useEffect, useState } from "react";

export const Clock = () => {
    let date = new Date();

    const [time, setTimeOut]=useState(new Date());

    useEffect(()=>{
        const intervalId = setInterval(()=>{
            setTimeOut(new Date());
        },1000)

        return ()=>{
            clearInterval(intervalId)
        }

    },[])


    return (
        <>
            <p>Current Date and Time is = {date.toLocaleString()}</p>
        </>
    );
}