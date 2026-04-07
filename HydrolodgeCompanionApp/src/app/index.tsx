import { Redirect, useRouter } from "expo-router"

export default function Index() {

  const loggedIn = false

  // to set a page to render by default, return a Redirect with the href to that screen above this comment
  if (loggedIn) {
    return <Redirect href='/screens/landing'/>  
  } else {
    return <Redirect href="/screens/account/login-page" />
  }
}
