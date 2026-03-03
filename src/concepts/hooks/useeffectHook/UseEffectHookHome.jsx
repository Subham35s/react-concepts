import { useEffect, useState } from "react";

const UseEffectHookHome = () => {

    const [count, setCount] = useState(0)
    const [val, setval] = useState(0)

    const fdata = () => {
        console.log("fdata function")
    }
    // empty dependency
    // useEffect(()=>{
    //     fdata()
    // },[])

    // useEffect(()=>{
    //     fdata()
    // },[count,val])

    //without dependency

    useEffect(() => {
        fdata()
    })


    return (
        <div>
            <h1>UseEffect</h1>
            <h2>{count}</h2>
            <p>{val}</p>
            <button onClick={() => setCount(count + 1)}>Update</button>
            <button onClick={() => setval(val + 10)}>update Val</button>
        </div>
    )
}
export default UseEffectHookHome;