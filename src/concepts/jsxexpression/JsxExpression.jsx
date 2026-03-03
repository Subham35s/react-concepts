const JsxExpression = () => {
    //jsx expression is used to access the js variable or
    //functions inside the jsx | html.
    // syntax------> {}

    //! Note --> inside the jsx expression is not possible to a varibale

    //!how to use js function || how to call js functions

    //! if  a function is returning  a jsx element then only we called as a component, 
    //! if it's not returning any element then it is a js function.

    let username = "sundari";
    let demo = () => {
        console.log("demo function")
    }
    let is_active = true;
    if (is_active){
        console.log("true");
    }
    else{
        console.log("false");
    }

    let arr = ['selaa', 'mala', 'lila'];
    // demo();   //
    return (
        <div>
            {/* <h1>{username}</h1>
            {username}
            <br />
            {username="lela"}
            <br />
            {username} */}
            <button onClick={demo}>click</button>
            {
                is_active?<h1>i am safe</h1>: <h1>i am dead</h1>
            }
            {/* {
                array.map((user)=>{
                    return(
                        <h1>{user}</h1>
                    )
                })
            } */}

            <h1>{arr[0]}</h1>
            <h1>{arr[1]}</h1>
            <h1>{arr[2]}</h1>

            {/* {
                arr.map((ele) => {
                    return <h1>{ele}</h1>
                })
            } */}



        </div>
    )
}
export default JsxExpression;