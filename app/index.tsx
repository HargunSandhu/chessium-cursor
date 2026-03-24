import { router } from "expo-router";
import { IntroScreen } from "../src/screens/IntroScreen";

const FONT_NAMES = {
  regular: "Inter_400Regular",
  italic: "Inter_400Regular_Italic",
  bold: "Inter_700Bold",
} as const;

const Index = () => {
  return (
    <IntroScreen
      fonts={FONT_NAMES}
      onGetStarted={() => {
        router.push("/sign-in");
      }}
    />
  );
};

export default Index;
