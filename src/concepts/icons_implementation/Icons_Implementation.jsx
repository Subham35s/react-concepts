import { IoHomeOutline, IoHomeSharp } from "react-icons/io5";
import { SiSpacex } from "react-icons/si";
import Tiger from "../../assets/tiger_image.jpg"

const Icons_Implementation =()=>{
    return(
        <div>
            <h1><IoHomeOutline size={100} color="red" fill="green" /></h1>
            <SiSpacex />
            <IoHomeSharp fill='red' />

            <img src={Tiger} alt=""  width={300}/>
        </div>

    )
}
export default Icons_Implementation;
