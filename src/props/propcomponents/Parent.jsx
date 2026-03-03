import Child from "./Child";

const Parent = () => {
let username = "Alex";

    return (

        <div id='parent' className='parent'>


            <Child name="sundary" age={22} email="Kavya@gmail.com" />
            <Child name={username} age={28} email="leela@gmail.com" />
            <Child name="mala" age={24} email="mala@gmail.com" />

        </div>
    )
}

export default Parent;