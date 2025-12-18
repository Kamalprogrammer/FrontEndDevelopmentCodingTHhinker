import { useState } from "react"
// to manager input values
export default function PrecForm() {
    const initValue = {
        name: "",
        userName: "",
        userPassword: "",
        gender: "",
        country: "",
        language: [],
    }


    const [form, setForm] = useState(initValue);

    const handleForm = (data) => {
        // localStorage.setItem("formData", JSON.stringify(form));

        data.preventDefault() 
        //to keep data into console or not refresh 
        console.log(form)
    }



    const handleInput = (e) => {
        if (e.target.value == "checkbox") {
            setForm((prev) => {
                const newLang = e.target.checked
                    ? [...prev.language, e.target.value]
                    : prev.language.filter((el) => el != e.target.value)
                return { ...prev, language: newLang };
            })
        } else {

            setForm((prev) => {
                return { ...prev, [e.target.name]: e.target.value }
            })
        }




    }






    return (
        <>
            <form action="" onSubmit={handleForm}>
                <label htmlFor="name">Name: </label>
                <input type="text"
                    placeholder="Enter Your Name..."
                    id="name" name="name"
                    onChange={handleInput} />
                <br /><br />

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    placeholder="Enter Your Email..."
                    name="userName"
                    onChange={handleInput} />
                <br /><br />

                <label htmlFor="password">Password: </label>
                <input
                    type="password"
                    name="userPassword"
                    id="password"
                    onChange={handleInput} />
                <br /><br />

                <label htmlFor="gender">Gender</label>
                <input type="radio" value={"male"} name="gender" id="male" onChange={handleInput} />
                <label htmlFor="male">Male</label>

                <input type="radio" value={"Female"} name="gender" id="Female" onChange={handleInput} />
                <label htmlFor="Female">FeMale</label>

                <br /><br />

                <label htmlFor="country">country</label>
                <select name="country" id="country" onChange={handleInput}>
                    <option value="">Select</option>
                    <option value="">India</option>
                    <option value="">Laxumburg</option>
                    <option value="">USA</option>
                </select>

                <br /><br />

                <label htmlFor="language">Language: </label>
                <input type="checkbox" name="language" value={"html"} onChange={handleInput} />
                <label htmlFor="html">HTML</label>

                <input type="checkbox" name="language" value={"js"}  onChange={handleInput} />
                <label htmlFor="js">js</label>

                <input type="checkbox" name="language" value={"css"}  onChange={handleInput} />
                <label htmlFor="css">CSS</label>
                <br /><br />

                <input type="submit" value={"Register"} />

            </form>
        </>
    )
}