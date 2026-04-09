import { useRouter } from "expo-router";
import { View, Text, Button, Image, FlatList, StyleSheet } from "react-native";
import NavBar from "@/src/components/nav-bar/nav-bar";
import style from "../../style";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
import EventCard from "@/src/components/event-card";
import SensorDataItem from "@/src/components/sensor-data-item";

export default function Events() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  const sampleEventsList = [
    {
      eventID: 1,
      date: "April 14",
      bodyText:
        "Event #1 info goes here.The event info goes here.The event info goes here.The event info goes here.",
    }, 
    {
      eventID: 2,
      date: "April 17",
      bodyText:
        "Event #2 info goes here.The event info goes here.The event info goes here.The event info goes here.",
    },
    {
      eventID: 3,
      date: "April 21",
      bodyText:
        "Event #3 info goes here.The event info goes here.The event info goes here.The event info goes here.",
    },
    {
      eventID: 4,
      date: "April 23",
      bodyText:
        "Event #4 info goes here.The event info goes here.The event info goes here.The event info goes here.",
    },
    {
      eventID: 5,
      date: "April 28",
      bodyText:
        "Event #5 info goes here.The event info goes here.The event info goes here.The event info goes here.",
    },
  ];

  const localStyles = StyleSheet.create({
    eventFlatList:{
      paddingBottom: height*0.125
    }
  })
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavBar />
      <View style={{ marginTop: insets.top }}>
        <Text style={[style.headerDefault, { marginTop: insets.top }]}>
          Events
        </Text>
        {/* Sensor Data FlatList  */}
        <FlatList
          data={sampleEventsList}
          renderItem={({ item }) => (
            <EventCard
              date={item.date}
              bodyText={item.bodyText}
              // onPress={item.onPress}
              disabled={true}
            />
          )}
          keyExtractor={(item) => item.eventID.toString()}
          scrollEnabled={true}
          contentContainerStyle={localStyles.eventFlatList}
          ListFooterComponent={
            <Text
              style={{
                fontStyle: "italic",
                textAlign: "center",
                marginTop: insets.bottom,
              }}
            >
              End of Events List
            </Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}
