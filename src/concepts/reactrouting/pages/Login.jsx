import React, { useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const [passwordIcon, setpasswordIcon] = useState(false)
    const navigate = useNavigate()


    const handleInput = (e) => {
        
        const {name,value}= e.target;
        setFormData({ ...formData, [name]: value });
        // console.log(e.target)

    }

    const handleForm = (e) => {
        e.preventDefault();
        localStorage.setItem("jwt_token", JSON.stringify
            ("nsdsknksndsnk"))
        navigate("/dashboard")
    }

return (
    <div className='w-full h-screen flex items-center justify-center'>
        <div className='w-[30%] h-[40%] rounded-2xl shadow-2xl shadow-gray-300'>
            <form onSubmit={handleForm}>
                <h1 className='text-center font-extrabold text-3xl '>Login</h1>

                <div className='flex flex-col w-[80%] m-auto p-2 gap-3'>
                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder='enter email' className='email p-2 border-1 rounded-sm' name='email' value={formData.email} onChange={handleInput} />
                </div>

                <div className='flex flex-col w-[80%] m-auto p-2 gap-3 relative'>
                    <label htmlFor="password">password</label>
                    <input type={passwordIcon?"text":"password"} placeholder='enter password' className='password p-2 border-1 rounded-sm'name='password' value={formData.password} onChange={handleInput} />

                    <div className='p-1 absolute top-12.5 right-7 cursor-pointer flex items-center justify-center' onClick={()=>setpasswordIcon
                        (!passwordIcon) }>

                            {
                                passwordIcon?<FaEye  size={20}/>:<FaEyeSlash size={20}/>
                            }

                    </div>
                </div>

                <div className='flex flex-col w-[80%] m-auto p-2 gap-3'>
                    <button className=' bg-amber-100 p-3 rounded-sm'>Submit</button>
                </div>
            </form>
        </div>
    </div>
)
}

export default Login
