import { useState } from "react";

export let Contactold = () => {



    let [data, setData] = useState({ name: "", email: '', message: "" })
    let handlechange=(e)=>{
        const{name,value}=e.target

        setData((prev)=>({
            ...prev,
            [name]:value,
        }))
    }
   


    let submit=(e)=>{
   e.preventDefault()
console.log(data);
setData({
    name:"",
    email:"",
    message:""
})

    }

    return <>

        <form onSubmit= {submit}>
            <div className="flex flex-col justify-center items-center p-7 gap-5">

                <div className="flex flex-col justify-start items-start ">
                    <label  htmlFor="name">Name</label>
                    <input  name="name" id="name" className="border border-red-600"
value={data.name}
                    onChange={
                        handlechange
                    }
                     />
                </div>

                <div className="flex flex-col justify-start items-start ">
                    <label htmlFor="email">Email</label>
                    <input  name="email" id="" className=" border border-red-600"
                     
                    value={data.email}
                       onChange={
                        handlechange
                    }/>

                </div>

                <div className="flex flex-col justify-start items-start ">
                    <label>Message</label>
                    <textarea name="message"  id="message" className=" border border-green-600 " 
                 value={data.message}
                    onChange={
                        handlechange
                    }>

                    </textarea>
                </div>
                <button  className="bg-pink-700 text-white rounded-2xl shadow-md p-5 sm:hover:bg-blue-700 md:hover:bg-yellow-500 ">Submit</button>

            </div>

        </form>
    </>
}