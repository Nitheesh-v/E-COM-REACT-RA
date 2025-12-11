export let CompB=(props)=>{
    console.log("compA:",props);
 let {onchangE}=props
 return<>
 <div>compB</div>
 <button onClick={()=>{onchangE("ram")}}>
SetData
 </button>
 {/* <button onChange={}></button> */}
 </>
}