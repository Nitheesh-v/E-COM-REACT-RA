import { useState } from "react"


let Comment = () => {
    let [name, setName] = useState("")
    let [message, setMessage] = useState("")
    let [data, setData] = useState({ name: "", message: "" })
    let [result, setResult] = useState([])
    return <>
        <div className="border border-green-950 m-6">
            <div>
                <center><h1>Comment using use state</h1></center>
                <label>enter the name</label>
                <input type="text" className="border-blue-800 border" onChange={(e) => {
                    return setData((prev) => {
                        return { ...prev, name: e.target.value }
                    })
                }} />

                <label>enter the message</label>
                <textarea className="border-blue-900 border" onChange={(e) => {
                    return setData((previous) => {
                        return { ...previous, message: e.target.value }
                    })
                }}>

                </textarea>
                <br></br>
                <button className="bg-black text-red-800 rounded-lg py-4 px-4"
                    onClick={() => {
                        return setResult((prev) => {
                            return [...prev, data]
                        })
                    }}>
                    submit
                </button>

            </div>
            <div>
                {result.map((items) => {
                    return (<div><h1>name::{items.name}</h1>
                        <h1>message::{items.message}</h1></div>)

                })}



                <h1>{JSON.stringify(data)}</h1>

                <h1>{JSON.stringify(result)}</h1>
            </div>
        </div>

    </>
}
export default Comment