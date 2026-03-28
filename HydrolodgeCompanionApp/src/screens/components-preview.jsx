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
import PasswordTextInput from '../components/input-fields/password-text-input';
import ConfirmPasswordTextInput from "../components/input-fields/confirm-password-text-input";
import EmailTextInput from "../components/input-fields/email-text-input";
import GenericTextInput from "../components/input-fields/generic-text-input";
import SearchBarTextInput from "../components/input-fields/search-bar-text-input";
import ArticlePreviewCard from "../components/article-preview-card";
import ArticleFullCard from "../components/article-full-card";
import EventCard from "../components/event-card";
import ProgressBar from "../components/progress-bar";
import StopLightBox from "../components/stop-light-box";
import LayerSelectionBar from "../components/layer-selection-bar";

export default function ComponentsPreview() {
  return (
    <ScrollView>
        <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 100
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
      <PasswordTextInput/>
      <ConfirmPasswordTextInput/>
      <EmailTextInput/>
      <GenericTextInput/>
      <SearchBarTextInput/>
      <ArticlePreviewCard title="Example Title" bodyText="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "/>
      <ArticleFullCard title="Example Title" subtitle="subtitle here"bodyText="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "/>
      <EventCard date="Feb 23" bodyText="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "/>
      <ProgressBar stage="2"></ProgressBar>
      <StopLightBox text="80%" ranking="3"></StopLightBox>
      <LayerSelectionBar stage="Bottom"/>
     </View>
    </ScrollView>
  );
}