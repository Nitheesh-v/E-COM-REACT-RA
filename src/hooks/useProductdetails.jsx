import { useEffect, useState } from "react"


const useProductdetails = () => {
    let [data,setData]=useState([])
    let [loading,setLoading]=useState(true)
    let fetchdata=async()=>{
      try{
        setLoading(true)
        let res= await fetch("https://dummyjson.com/products");
        let  data=await res.json()
        setData(data.products)
        console.log(data,loading);
      }catch(err){
        console.log(err);
      }finally{
        setLoading(false)
    
      }
     
    }
    useEffect(()=>{
      fetchdata()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[])
    return {data,loading}
}

export default useProductdetails