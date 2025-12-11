import { useEffect, useState } from "react"

const Usestatee=()=>{

    const [value,setValue]=useState("sam")
    useEffect(()=>{
        console.log("effect executing");
    })
    return<>
    <div className="border-b-8 border-red-600 border-4">
        <h1>usestate for string using callback</h1>
    <p>{value}</p>

<button className="bg-blue-500" onClick={()=>{setValue("ram")}}>click</button>
    </div>
   
    </>


}

export default Usestatee