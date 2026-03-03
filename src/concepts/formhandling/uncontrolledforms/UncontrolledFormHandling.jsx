import { useRef } from "react"
import { toast } from "react-toastify"

const UncontrolledFormHandling = () => {

     const maleRef=useRef(null)
     const femaleRef=useRef(null)
     const otherRef=useRef(null)

     const handleForm=()=>{
        e.priventDefault()
        const username=usernameRef.current.value
        const password=passwordRef.current.value
        const gender=(maleRef.current.checked)?"male":(femaleRef.current.checked)? "femal":(otherRef.current.checked)?"others":null
        
        
     }



    // const usernameRef = useRef()
    // const handleForm = (e) => {
    //     e.preventDefault()
    //     // console.log(e)
    //     // console.log("form submitted")
    //     const username = usernameRef.current.value;
        
    //     if (!username) {
    //         toast.error("All fields are requirdev", { position: "top-center" })
    //         return
    //     }
    //     console.log("hello")
    // }                    //stop the defferent behaviour of yours

    return (
        <>
            <h1>UncontrolledFormHandling</h1>
            <form onSubmit={handleForm}>
                <input type="text" placeholder="enter your name" ref={usernameRef} />
                <br />
                
                <button>Submit</button>
            </form>

        </>
    )
}
export default UncontrolledFormHandling;