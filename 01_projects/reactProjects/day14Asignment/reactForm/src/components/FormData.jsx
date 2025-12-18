export default function FormData() {

const handleSubmit=()=>{

}

const handleInput= ()=>{

}


    return <div className="form text-center">
        <form action="" onSubmit={handleSubmit}>


            <label htmlFor="name">Name : </label>
            <input type="text" placeholder="Enter Your Name..." id="name" onChange={handleInput} />
            <br />
            <label htmlFor="age">Age : </label>
            <input type="number" min={1} max={100} id="age" name="name" onChange={handleInput}/>

            <br />

            <label htmlFor="address">Address : </label>
            <input type="text" name="name" id="name" placeholder="Enter Your Address" onChange={handleInput} />

            <br />

            <label htmlFor="department">Department : </label>
            <select name="name" id="department" onChange={handleInput}>
                <option value="">select</option>
                <option value="it">IT</option>
                <option value="hr">HR</option>
                <option value="sales">Sales</option>
            </select>
            <br />

            <label htmlFor="salary">Salary</label>
            <input type="number" name="name" id="salary" placeholder="Enter Your Salary" onChange={handleInput} />
            <br />

            <label htmlFor="marital">Marital State : </label>
            <input type="checkbox" id="married" value={"Married"}  onChange={handleInput}/>
            <label htmlFor="married">Married</label>

            <input type="checkbox" id="unmarried" value={"Unmarried"} onChange={handleInput}/>
            <label htmlFor="unmarried">Unmarried</label>

            <br />

            <input type="file" />

        </form>
    </div>
}