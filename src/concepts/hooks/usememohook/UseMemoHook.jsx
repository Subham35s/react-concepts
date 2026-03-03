import React, { useMemo, useState } from 'react'

//usememo always return value
const UseMemoHook = () => {
    const [count,setCount]=useState(0)

   const expensiveCalculation=useMemo(()=>{
    let sum=0
    for(let i=1;i<=1000000000;i++){
        sum+=i
    }
    return sum
   },[])
   console.log(expensiveCalculation)
  return (
    <div>
     <h1> UseMemoHook</h1>
     <h1 className='text-6xl'>{count}</h1>
     <button className=" p-2 bg-amber-700"onClick={()=> setCount(count+1)}>update</button>
    </div>
  )
}

export default UseMemoHook
