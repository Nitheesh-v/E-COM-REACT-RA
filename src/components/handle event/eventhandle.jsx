import { useState } from "react"

let Counter = () => {
   // let value = 0
    const [values,setvalues]=useState(0)
    return <>
        <p>{values}</p>
        <div className="flex gap-4">
            <button className="bg-green-500 h-[50px] w-[50px]" 
            onClick={()=>{
                 setvalues(values+1)
            }}>+</button>
            
            <button className="bg-yellow-500 h-[50px] w-11"  onClick={()=>{
                   setvalues(values-1)
            }}>-</button>
            <button className="bg-red-500 h-[50px] w-11" onClick={()=>{
               setvalues(0)
            }}>reset</button>
        </div>

    </>
}
export default Counter