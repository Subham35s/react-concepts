import { useState } from "react";

const UseStateHook=()=>{

    const [count , setCount] = useState(0)


    // // it is used to store the data and update the data dynamicaly.
    // // const data = useState();
    // // const [x,y] = useState(10);
    // // console.log(x);
    // // console.log(y);

    // const [count,setCount]= useState(0)

    // const updatevalue=()=>{
    //     setCount(count+1)
    // }

    // // console.log("hello")
    // const sub = () =>{
    //     setCount(count-1);
    // }

    // const reset = () =>{
    //     setCount(0);
    // }
    // // console.log("hello")

    // return(

    //     <div>
    //         {/* <button onClick={updatevalue}>count {count}</button> */}


    //         <h1>{count}</h1>
    //         <button onClick={updatevalue}>+1</button>

    //         <button onClick={sub}>-1</button>
    //         <button onClick={reset}>reset</button>
           
    //     </div>
    // )
}
export default UseStateHook;