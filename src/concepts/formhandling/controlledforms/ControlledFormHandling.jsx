import { useState } from "react"

const ControlledFormHandling = () =>{
    
     const [formData,setFormData] = useState({
        username: "",
        email: "",
        password: "",
        phoneno:""
     })

     const [errors,setErrors]=useState(null)

     const handleInput = (e)=>{
        const {name,value}=e.target
        setErrors(null)
        setFormData({...formData,[name]:value})
        // console.log()
     }

     const handleForm = (e) =>{
        e.preventDefault()

    //    if(formData.username.startsWith(" ")){
    //     setErrors(true);//use another tream method
    //    }

    // if(formData.username.trim() === " "){
    //     setErrors(true)  //for username space put show error
    // }
       
        if(!formData.username){
           setErrors(true)
        }
        setFormData({
            username:""
        })
        // console.log(formData)
     }


    // const [username,setUsername] =useState("")
    // const handleInput =(e)=>{
    //     const {name,value}=e.target

    //     // console.log([name]:value);
    //     setUsername(value)
    // }
    // const handleForm=(e)=>{
    //     e.preventDefault()
    // }
    return(
        <div>
            <form onSubmit={handleForm}>

                {/* if any change is happend by this  onChange event trigering value put or change  */}
                <input type="text" placeholder="username" name="username" onChange={handleInput} 
                 value={formData.username}/>
                 {
                    errors? <p style={{color:"red"}}>username is required <sup>*</sup></p>:""
                 }
                <br />
                <input type="email" placeholder="Email" name="email" onChange={handleInput} />
                <br />
                <input type="text" placeholder="password" name="password" onChange={handleInput} />
                <br />
                <input type="text" placeholder="phoneno" name="phoneno" onChange={handleInput} />
                <br />
                <button>submit</button>
            </form>
            
            <h1>{formData.username}</h1>
            <h1>{formData.email}</h1>
            <h1>{formData.password}</h1>
            <h1>{formData.phoneno}</h1>
        </div>
    )
}
export default ControlledFormHandling;

//letter convert in quarcode
//privious data came spread.... use dot