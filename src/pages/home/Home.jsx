import { List } from "../../components/gridex/listexample/List"
import { Herosection } from "../../components/herosection/Herosec"
import { useOnlineOffline } from "../../hooks/useOnline/Offline"

 export const Home = () => {
  let state=useOnlineOffline()
  console.log(state);
    return (
      <>
<Herosection/>
        <List/>
        
      </>
    )
  }

  //list==== product page in home