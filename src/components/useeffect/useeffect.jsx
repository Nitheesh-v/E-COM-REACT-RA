

import { useEffect, useState } from "react"
import { ShimmerThumbnail } from "react-shimmer-effects";
import Header from "../header/Header";
import { List } from "../gridex/listexample/List";
import Counter from "../handle event/eventhandle";
import Usestatee from "../USESTATE/usestatee";

const Useeffectex = () => {
    const [data, setData] = useState([])  //for setting api datas
    const [load, setLoad] = useState(true)
    console.log("befire effext");

    //const [value, setValue] = useState("sam")


    //useeffect

    useEffect(() => {
        console.log("effect executing");
        <>
        </>


        fecthdata()

    }, [])

    const fecthdata = async () => {
        try {
            setLoad(true)
            const response = await fetch("https://dummyjson.com/users")
            console.log(response);
            const data = await response.json()
            console.log(data.users);
            setData(data.users)
            // setLoad(false)
        } catch (error) {
            console.log(error);
        }
        finally {
            setLoad(false)
        }

    }






    console.log("succes effect")

    if (load) {
        return <ShimmerThumbnail height={250} rounded />;
    } else {
        return <>
            <div className="border-b-8 border-red-600 border-4">
                <h1>useeffect example</h1>
            </div>

            <div className="border-b-8 border-green-600 border-4 ">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
                    {data.map((item) => (
                        <div key={item.id} className="bg-white shadow-md rounded-lg p-4 border-t-4 border-green-600">
                            <div className="flex items-center space-x-4 mb-4">
                                <img src={item.image} alt={item.firstName} className="w-16 h-16 rounded-full object-cover" />
                                <div>
                                    <h2 className="text-lg font-semibold">{item.firstName}</h2>
                                    <p className="text-sm text-gray-500">{item.email}</p>
                                </div>
                            </div>

                            <div className="text-sm text-gray-700">
                                <p><span className="font-medium">Username:</span> {item.username}</p>
                                <p><span className="font-medium">Phone:</span> {item.phone}</p>
                                <p><span className="font-medium">Gender:</span> {item.gender}</p>
                                <p><span className="font-medium">Eye Color:</span> {item.eyeColor}</p>
                                <p><span className="font-medium">Role:</span> {item.role}</p>
                                <p><span className="font-medium">University:</span> {item.university}</p>
                                <p><span className="font-medium">Weight:</span> {item.weight}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>




        </>
    }






}

export default Useeffectex