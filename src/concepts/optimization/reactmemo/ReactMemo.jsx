import React, { useState } from 'react'
import Child from './Child'

const ReactMemo = () => {
    const[count,setCount]=useState(0)
    console.log("parent")
  return (
    <div>
        <p className='text-3xl'>{count}</p>
        <button className='p-2 bg-amber-300'onClick={()=>setCount(count+1)}>update</button>
        <hr />
        <Child name="leela"/>


    </div>
  )
}

export default ReactMemo
