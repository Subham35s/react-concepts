import React, { useCallback, useState } from 'react'
import Child from './Child'

const UseCallBackHook = () => {
    const [count, setCount] = useState(0)
    console.log("parent")

const deleteUser = useCallback(() => {
    console.log("user delete")
}, [])

return (
    <div>
        UseCallBackHook
        <p>{count}</p>
        <button onClick={() => setCount(count + 1)}>update</button>
        <hr />
        <Child data={deleteUser} />
    </div>
)
}

export default UseCallBackHook
