import { useRef } from "react"
import "./userefhook.css"

const UseRefHookTask1 = () =>{
    
    const themeRef=useRef()
    const changeTheme= () =>{
        themeRef.current.classList.toggle("dark")
        console.log(themeRef.current.classList.value)
    }
    return(
        <div className="homepage demo remo" ref={themeRef}>

            <button onClick={changeTheme}>theme</button>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum ex pariatur inventore sequi nihil? Quia autem quam error, atque laudantium reprehenderit quos eveniet exercitationem fuga ex illum assumenda, enim ea.
            </p>
        </div>
    )
}

export default UseRefHookTask1;