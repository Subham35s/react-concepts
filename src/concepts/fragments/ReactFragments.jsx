import { Fragment } from "react";

const ReactFragments = () =>{
    const arr=['sundari', 'sheela', 'leela','mala']

    return(
        <>
            <ul>
                {
                    arr.map((ele)=>{
                       return(
                         <>
                           <li>{ele}</li>
                           <a href="">{ele}</a>
                        </>

                       )
                    })
                }
            </ul>

            {/* <Fragment>
                <h1>hii</h1>
            </Fragment> */}

        </>
    )
}
export default ReactFragments;