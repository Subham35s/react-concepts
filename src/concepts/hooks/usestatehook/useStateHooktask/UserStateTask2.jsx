import { useState } from "react";

const UserStateTask2 = () =>{

const [userData,setuserData] = useState({
    username:"sundari",
    age:"23",
    email:"sundsari@123gmail.com",
    phone:1234567893,
    gender:"femail",
    loc:"BBSR",
    b_group:"b+"

})

const {username,age,email,phone,gender,loc,b_group}=userData;

const updateName= () =>{
    const newvalue = prompt("enter your name")
    setuserData({...userData,username:newvalue})
}



    return(
        <div className="card">
            <div className="box">
                 <h1>{username}</h1>
                 <p>{age}</p>
                 <p>{email}</p>
                 <p>{phone}</p>
                 <p>{gender}</p>
                 <p>{loc}</p>
                 <p>{b_group}</p>
            </div>
        </div>
    )
}
export default UserStateTask2;