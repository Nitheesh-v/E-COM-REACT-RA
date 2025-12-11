                                 //props
  
  
  let Productcard=(props)=>{
  return <>
  <div>
    <p>{props.title}</p>
    <p >{props.author}</p>
  </div>
  </>
}
export const Gridex=()=>{
  return <>
  <div className="mx-auto 2xl:container">
    <div className="mx-auto w-[90%] grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
         <Productcard title={"atomic helll"} author={"how are ypu"} cost={"8352"}/>
         <Productcard title={"atomic helll"} author={"how are ypu"} cost={"8352"}/>
         <Productcard title={"atomic helll"} author={"how are ypu"} cost={"8352"}/>
         <Productcard title={"atomic helll"} author={"how are ypu"} cost={"8352"}/>
         <Productcard title={"atomic helll"} author={"how are ypu"} cost={"8352"}/>
         <Productcard title={"atomic helll"} author={"how are ypu"} cost={"8352"}/>
    </div>

  </div>
  </>
}
