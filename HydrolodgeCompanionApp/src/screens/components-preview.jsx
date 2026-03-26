import { ScrollView, Text, View } from "react-native";
import Home from "../screens/home";
import ButtonDefault from '../components/buttons/button-default';
import ButtonFull from '../components/buttons/button-full-width';
import { Assets, Button } from "@react-navigation/elements";
import ButtonHalfWidth from "../components/buttons/button-half-width";
import ButtonHalfWidthNarrow from "../components/buttons/button-half-width-narrow";
import ButtonQuarterWidthNarrow from "../components/buttons/button-quarter-width";
import DeleteButton from "../components/buttons/delete-button";
import CancelButton from "../components/buttons/cancel-button";
import LandingPageTile from "../components/buttons/landing-page-tile";
import SearchButton from "../components/buttons/search-button";
import AddButton from "../components/buttons/add-button";

export default function ComponentsPreview() {
  return (
    <ScrollView>
        <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <ButtonDefault text="Default Button"/>
      <ButtonFull text="Full Width Button"/>
      <ButtonHalfWidth text="Half Width Button"/>
      <ButtonHalfWidthNarrow text="Half Width Narrow Button"/>
      <ButtonQuarterWidthNarrow text="1/4 width"/>
      <DeleteButton text="Delete"/>
      <CancelButton/>
      <LandingPageTile text="education"/>
      <SearchButton/>
      <AddButton/>
     </View>
    </ScrollView>
  );
}