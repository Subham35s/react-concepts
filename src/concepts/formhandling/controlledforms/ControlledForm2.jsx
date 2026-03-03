import { useState } from "react"

const ControlledForm2 = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        course: ""
    })


    const { username, email, password, course } = formData

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    const handleForm = (e) => {
        e.preventDefault()
        // write a logic to send the data to backend
        console.log(formData)
        setFormData({
            username: "",
            email: "",
            password: "",
            course: ""
        })
    }

    return (
        <div>

            <form onSubmit={handleForm}>
                <div>
                    <input type="text" name="username" placeholder="Enter username"
                        value={username} onChange={handleInput} />
                </div>

                <div>
                    <input type="text" name="email" placeholder="Enter email"
                        value={email} onChange={handleInput} />
                </div>

                <div>
                    <input type="text" name="password" placeholder="Enter password"
                        value={password} onChange={handleInput} />
                </div>

                <label htmlFor="course">Course</label>
                <select name="course" value={course} onChange={handleInput}>

                    <option value="" selected={!course ? true: false}></option>
                    <option value="B.Tech">B.Tech</option>
                    <option value="B.sc">B.sc</option>
                    <option value="MCA">MCA</option>
                </select>
                <button>Submit</button>
            </form>

        </div>
    )
}
export default ControlledForm2;

//how to handel redio button/ check box