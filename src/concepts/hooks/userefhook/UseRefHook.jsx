import { useRef } from "react";

const UseReFHook= () =>{
    const [name, setName] =useState("sundari")

    
    const nameRef = useRef()
    const updateText = () =>{
        nameRef.current.innerText = "Leela"
    }

    console.log("hii")

    return(
        <div>
            {/* <h1>{text}</h1>
            <button onClick={()=>}></button> */}



            <h1 ref={nameRef}>sundari</h1>
            <button onClick={updateText}>update name</button>
        </div>
    )
}
export default UseReFHook;