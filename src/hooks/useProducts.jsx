import { useEffect, useState } from "react"



let useProducts=(ProductDataid)=>{

    let [data, setData] = useState([])
    let [loading, setLoading] = useState(true)


    let fetchdata = async (ProductDataid) => {
        try {
            setLoading(true)
            let res = await fetch(`https://dummyjson.com/products/${ProductDataid}`)
            let data = await res.json()
            setData(data)
            console.log(data, loading)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchdata(ProductDataid.id)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return {data,loading}
}
export default useProducts