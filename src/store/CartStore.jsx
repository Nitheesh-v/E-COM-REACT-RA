import { createContext, useState } from "react";
import UserContent from './Contextapi';

// eslint-disable-next-line react-refresh/only-export-components
export let CartContext = createContext()


export let CartProvider = ({ children }) => {

  const [cart, setCart] = useState([])

  //add items to the cart
  let addItems = (newItems) => {
    // setCart((prev)=>{[...prev,newItems]
    // })

    setCart([...cart, newItems])
  }


  //clearcart item

  const clearCart = () => {
    setCart([])
  }

  //Remove specific items
  let removeItems = (itemsId) => {
    let updatedCart = cart.filter((items) => {
      return items.id !== itemsId
    })
    setCart(updatedCart)

  }

  //update
  const updateCart = (itemsId, newQuantity) => {
    let updatedCartnew = cart.map((items) => {
      if (items.id === itemsId) {
        return { ...items, quantity: newQuantity }
      }
      return items
  
    })
    setCart(updatedCartnew)
  }



  return <>
    <CartContext.Provider value={{ cart, addItems, clearCart, removeItems,updateCart }}>
      <UserContent.Provider value={{ name: "RaNMMMNm" }}>
        {children}
      </UserContent.Provider>
    </CartContext.Provider>

  </>

}
