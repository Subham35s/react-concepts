import { Fragment } from "react";

const ListAndKeys=()=>{   // reconsilation process
    // let arr=['sundari','sheela','leela','mala','shakila'] // for chnage the one name 
    let arr=['sundari','sheela','leela','urmila','shakila']

    return(
        <div>
            {
                arr.map((ele,index)=>{
                    return(
                        // <h1 key={index}>{ele}</h1> // rap in empty container it pass error
                        
                        <Fragment key={index}> 
                            <h1>{ele}</h1>
                            <p>li</p>
                        </Fragment>
                    )
                })
            }
            
        </div>
    )
}

export default ListAndKeys;