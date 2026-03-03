import Card from "./Card";

const DefaultPropsconcept = () =>{

    const user = [
        {username:"shella",age:22},
        {age:25},
        {username:"sundari"}

    ]


    return(
        <div>
           {
            user.map((ele)=>{
                return( 
                    <Card user={ele}/>
                )
            })
           }

        </div>
    )
}
export default DefaultPropsconcept;