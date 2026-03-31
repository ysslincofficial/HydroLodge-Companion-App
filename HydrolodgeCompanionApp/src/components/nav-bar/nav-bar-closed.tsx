// Potentially use React Navigation??
// see React Navigation tutorial here for info: https://www.youtube.com/watch?v=QpfAyQgphgw 
// This tutorial includes manual setup: https://www.youtube.com/watch?v=HuwQwNDLaJ8 

//also expo nav bar

import { View, Text } from 'react-native'
import { SafeAreaView, useSafeAreaFrame, useSafeAreaInsets } from "react-native-safe-area-context"

export default function NavBarClosed() {
    const insets = useSafeAreaInsets()

    return (
        <View style={{
        paddingTop: insets.top,
        backgroundColor: 'red'
      }}>
        <Text>This is where the header would go</Text>
      </View>
    )
}