import { Redirect } from "expo-router"
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Index() {


  // to set a page to render by default, return a Redirect with the href to that screen above this comment
  return <Redirect href="/screens/account/login-page" />
}
