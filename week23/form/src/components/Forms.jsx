import { useState } from "react"
export default function Form() {

    // this is to store default values of input 

    const initialValue = {
        username: "",
        useremail: "",
        userpassword: "", 
        gender: "",
        country: "",
        language:[],
    };


    const[form, setForm] = useState(initialValue);


    const handlesubmit=(e)=>{
        e.preventDefault();
        console.log(form);

    }

    const handleInput = (e)=>{
        // console.log(e.target.name, e.target.value);
        if(e.target.type =="checkbox"){
            setForm((prev)=>{


                const newLang = e.target.checked
                ?[...prev.language, e.target.value] //on true condition this value will be handled 
                : prev.language.filter((el)=>el != e.target.value) // yadi element mei value pahle ke target value se match nahi hoti 
//Matlab filter karega wo saare elements jo user ke selected value ke barabar nahi hain.


                return{...prev, language:newLang};
            });

        }else{
            setForm((prev)=>{
                return{...prev, [e.target.name]:e.target.value}
            })
        }
        
    };


    return (
        <div className="form">
            <form action="" onSubmit={handlesubmit}>
                
                <label htmlFor="name">Name: </label>
                <input type="text"
                    id="name"
                    placeholder="Enter Your Name..."
                    onChange={handleInput}
                    autocomplet="true" />
                <br /><br />


                <label htmlFor="email">Email: </label>

                <input type="email"
                 name="username" 
                 id="email" 
                 placeholder="Email...."
                onChange={handleInput}  autocomplet="true"/>

                <br /><br />
                <label htmlFor="password">Password: </label>
                <input type="password" name="userpassword" id="password" placeholder="Enter Your Password..."
                    onChange={handleInput} />

                <br /><br />
                <label htmlFor="gender">Gender: </label>
                <input type="radio" name="gender" value={"male"} id="male" onChange={handleInput} />
                <label htmlFor="male">Male </label>

                <input type="radio" name="gender" value={"female"} id="female" onChange={handleInput} />
                <label htmlFor="female">Female </label>

                <br /><br />


                <label htmlFor="country">Country</label>
                <select name="country" id="country"  onChange={handleInput}>


                    <option value=""> Select</option>
                    <option value="USA"> USA</option>
                    <option value="UK"> UK</option>
                    <option value="Laxumburg"> Laxumburg</option>
                </select>

                <br /><br />
                <label htmlFor="language">Language: </label>
                <input type="checkbox" name="language" id="html" value={"html"} onChange={handleInput}/>
                <label htmlFor="html"> HTML</label>

                <input type="checkbox" name="language" id="css" value={"css"} onChange={handleInput}/>
                <label htmlFor="css"> CSS</label>

                <input type="checkbox" name="language" id="js" value={"js"} onChange={handleInput}/>
                <label htmlFor="js"> js</label>

                <br /><br />

                <input type="submit" value={"Register"} />






            </form>



        </div>
    )
}