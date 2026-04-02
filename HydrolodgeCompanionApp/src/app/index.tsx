import ComponentsPreview from "../screens/components-preview";
<<<<<<< HEAD
import { useRouter } from "expo-router"
import ButtonDefault from "../components/buttons/button-default";
import { View } from 'react-native';
import NavBarClosed from "../components/nav-bar/nav-bar-closed";

export default function Index() {
  const router = useRouter()

  return (
    <View style={{flex:1}}>
      <NavBarClosed />
      <View style={{flex:1, backgroundColor: 'white'}}>
        <ButtonDefault text="to events screen" onPress={()=>{router.navigate("/events")}} />
      </View>
    </View>
  )
=======
import NavBar from "../components/nav-bar/nav-bar";
export default function Index() {
  return (<>
    <NavBar/>
    {/* <NavBarOpen/> */}
  </>
)
 
>>>>>>> ca474ae (added nav bar with closed and open states. Menu button is able to open/close menu)
}
