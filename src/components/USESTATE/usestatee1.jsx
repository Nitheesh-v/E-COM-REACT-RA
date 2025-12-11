import { useState } from "react"

const Usestatee1=()=>{
let [value,setValue]=useState(true)
return<>
<div className="border-collapse border-red-600">
    <p>{value}</p>
    <button className="bg-red-800 p-2" onClick={()=>{
    setValue(false);
    }}>click</button>
</div>
</>
}
export default Usestatee1