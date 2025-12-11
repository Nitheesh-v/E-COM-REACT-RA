import { useEffect, useState } from "react"

//offline/online           
//custom hook


 export let useOnlineOffline=()=>{
let[state,setState]=useState(navigator.onLine)
console.log(state);

useEffect(()=>{
    addEventListener("online",()=>{
        setState(true)
    })
    addEventListener("offline",()=>{
        setState(false)
    })
})
return state;

 }