import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='navbar w-full h-20 bg-gradient-to-r from-fuchsia-500 to-rose-600 flex items-center justify-around'>
      <div className='logo w-58 h-full flex items-center justify-center capitalize'>
        <Link to={"/"}>logo</Link></div>
      
      <ul className='navlist w-2xl h-full  flex items-center justify-around '>
        <li className='li p-2 b rounded-lg text-white cursor-pointer capitalize'>
          <Link to={"/home"}>home</Link></li>

        <li className='li p-2 rounded-lg text-white cursor-pointer capitalize'>
           <Link to={"/about"}>about</Link></li>

        <li className='li p-2 rounded-lg text-white cursor-pointer capitalize'>
           <Link to={"/project"}>project</Link></li>

        <li className='li p-2  rounded-lg text-white cursor-pointer capitalize'>
           <Link to={"/contact"}>contact</Link></li>
      </ul>

      <button className='login p-2 pl-6 pr-6 bg-amber-200 rounded-lg text-white'><Link to={"/login"}>Login</Link></button>
    </div>
  )
}

export default Navbar;
