import { useContext } from "react"
import { CartContext,  } from "../store/CartStore"

 export let useCartContext=()=>{

    return useContext(CartContext)
}