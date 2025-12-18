import axios from "axios";
import { useState, useEffect } from "react";
export default function Api() {

    const [mydata, setGetData] = useState([])

    // fetching data from Fetch

    let api = "http://localhost:3000/cities";

    // simple way to get data from loca Server 
    // const getData = (api) => {/
    //     axios.get(api)
    //         .then((data) => console.log(data))
    //         .catch((err) => err)
    // // }



    // when we want to update



    // axios.post('/user?ID=1')
    //     .then(function (response) {
    //         console.log(response);
    //     })
    //     .catch(function (error) {
    //         console.log(error);
    //     });



    axios.post(api, {
        name: "kamal",
        population: 1,
    })



    // const fetchandGetUser = async () => {
    //     try {
    //         const data = await getData();
    //         setGetData(data.data);
    //         console.log(data);


    //     } catch (error) {
    //         console.log(error);
    //     }
    // };

    // useEffect(() => {
    //     fetchandGetUser();
    // }, [])


    return (
        <>
            <h1>data is comming from Axio Method</h1>
        </>
    )
}