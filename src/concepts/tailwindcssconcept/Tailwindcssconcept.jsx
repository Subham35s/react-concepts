import React from 'react'

const Tailwindcssconcept = () => {

    const arr=[1,2,3,4,5,6,7,8,9,10]
  return (
    <div>
      {/* <h1 className='bg-[#34f134] text-black-500 text-[100px] 
      font-extrabold underline uppercase'>TalWindcssConcept</h1> */}

       {/* //!w-width  , h- height */}

     {
        arr.map((ele,index)=>{
         <div  key ={index} className='w-[300px] h-[300px] bg-gray-300 border-2 border-red-500 rounded-lg'>{ele}</div>
     })
     }
    </div>
  )
}

export default Tailwindcssconcept
