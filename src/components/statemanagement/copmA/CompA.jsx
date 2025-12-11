import { useState } from "react"
import { CompB } from './../CompB/CompB';

let CompA=()=>{
    let [data,setData]=useState("SAM")
    let  onchangee=(newData)=>{
        setData(newData)

    }

    return<>
    <div>
        <CompB data={data} onchangE={onchangee}/>
    </div>
    <p>data:{data} </p>
    </>
}
export default CompA


                                         //explanation

// 🔹 CompA.js — The Parent Component
// js
// Copy
// Edit
// import { useState } from "react"
// import { CompB } from './../CompB/CompB';

// let CompA = () => {
//     let [data, setData] = useState("SAM")    // state 'data' initialized to "SAM"

//     let onchangee = (newData) => {
//         setData(newData)                    // update 'data' when called
//     }

//     return <>
//         <div>
//             <CompB data={data} onchange={onchangee}/>   {/* pass props to CompB */}
//         </div>
//         <p>data: {data} </p>                              {/* display updated data */}
//     </>
// }

// export default CompA
// Key points:
// data is a piece of state initialized with "SAM".

// setData updates that state.

// onchangee is a function passed down to CompB to allow it to modify data.

// The current value of data is displayed in a paragraph (<p>).

// 🔹 CompB.js — The Child Component
// js
// Copy
// Edit
// export let CompB = (props) => {
//     console.log("compA:", props);          // logs the received props
//     let { onchange } = props              // destructures the 'onchange' function

//     return <>
//         <div>compB</div>
//         <button onClick={() => { onchange("ram") }}>
//             SetData
//         </button>
//     </>
// }
// Key points:
// CompB receives two props from CompA: data and onchange.

// onchange is a function (onchangee from CompA) that allows CompB to update data in CompA.

// When the button is clicked, it triggers onchange("ram"), which updates data in CompA from "SAM" to "ram".

// 🔁 How It All Works Together
// CompA renders with data = "SAM".

// CompA passes data and onchangee to CompB as props.

// CompB renders and shows a button.

// When the user clicks the SetData button in CompB, it calls onchange("ram"), which triggers setData("ram") in CompA.

// This causes CompA to re-render with the updated data = "ram".

// The updated value "ram" is displayed in the <p> tag.

// 🧠 Summary
// Data flow: CompA ➡️ CompB (via props) and CompB ➡️ CompA (via callback).

// Purpose: This is a simple example of lifting state up in React — where child components can trigger changes in the parent’s state via functions passed as props.
