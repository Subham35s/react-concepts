import { useState } from "react";

const UserStateTask3= () =>{
    const [userData,setuserData] = useState([])

    const fdata=async () =>{
        try {
            const data=await fetch("https://api.github.com/users")
        const res=await data.json()
        setuserData(res)
            
        } catch (error) {
            console.log(error)
            
        }

    }

    console.log(userData)
    return(
        <div>
            UseStateTask3
            <button onClick={fdata}>feach the data</button>

        </div>
    )
}
export default UserStateTask3;