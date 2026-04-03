import ComponentsPreview from "../screens/components-preview";
import { useRouter } from "expo-router"
import ButtonDefault from "../components/buttons/button-default";
import { ScrollView, View } from 'react-native';
import NavBar from "../components/nav-bar/nav-bar";

export default function Index() {
  const router = useRouter()

  return (
    <ScrollView>
      <View style={{flex:1, flexDirection: 'column', backgroundColor: 'white',paddingTop: 60, padding: 5}}>
        <NavBar/>
        <ButtonDefault text="to events screen" onPress={()=>{router.navigate("/events")}} />
      </View> 
    </ScrollView>
  )
}
