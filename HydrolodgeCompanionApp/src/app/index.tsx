import ComponentsPreview from "../screens/components-preview";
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
}
