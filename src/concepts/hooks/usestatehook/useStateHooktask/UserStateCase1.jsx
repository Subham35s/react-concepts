import { useState } from "react";

const UserStateCase1 = () =>{


    const [count,setCount] = useState(0);
    console.log(count);
    // const UpdateVal= ()=>{
    //     setCount(count+1)
    // }
    // UpdateVal()
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>{setCount(count+1)}}>Click</button>
        </div>
    )
}

export default UserStateCase1;