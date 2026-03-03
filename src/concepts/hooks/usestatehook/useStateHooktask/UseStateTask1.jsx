import { useState } from "react"
import { FaHeartBroken, FaRegHeart } from "react-icons/fa"
import { IoIosHeart } from "react-icons/io"

const UseStateTask1 = () => {


     const [proposal,setproposal] = useState(null)

            const acceptProposal = () =>{
                setproposal(true)
            }
            const rejectProposal = ()=>{
                setproposal(false)
            }

    return (
        
        <div className="mainbox">
          
            <div className="box">
                {
                    proposal=== null?< FaRegHeart /> : (proposal === true)? <IoIosHeart />  :<FaHeartBroken fill ="red" /> 

                }
                <div className="btn">
                    <button onClick={acceptProposal}>Accept</button>
                    <button onClick={rejectProposal}>Reject</button>
                </div>

            </div>

        </div>
    )
}
export default UseStateTask1;