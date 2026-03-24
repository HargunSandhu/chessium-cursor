import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { useCallback } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { GradientButton } from "../../app/components/GradientButton";

const BG = "#0B0E13";

type IntroScreenProps = {
  onGetStarted?: () => void;
  /** Loaded Inter font family names from useFonts */
  fonts: {
    regular: string;
    italic: string;
    bold: string;
  };
};

export function IntroScreen({ onGetStarted, fonts }: IntroScreenProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const imageMaxWidth = Math.min(width - 48, 340);

  const handleGetStarted = useCallback(() => {
    onGetStarted?.();
  }, [onGetStarted]);

  return (
    <SafeAreaView
      style={[
        styles.root,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <StatusBar style="light" />
        <Text style={[styles.title, { fontFamily: fonts.bold }]}>Chessium</Text>

        <View style={styles.hero}>
          <Image
            source={require("../../assets/images/chessium-logo.png")}
            style={[
              styles.knight,
              { width: imageMaxWidth, height: imageMaxWidth },
            ]}
            contentFit="contain"
            accessibilityLabel="Chess knight illustration"
          />
        </View>

        <View style={styles.bottom}>
          <Text style={[styles.headline, { fontFamily: fonts.bold }]}>
            The Board Awaits{"\n"}Your Move.
          </Text>
          <Text style={[styles.subhead, { fontFamily: fonts.italic }]}>
            Train your brain, play thrilling matches, and climb the ranks in
            this interactive chess app
          </Text>
          <GradientButton
            text="Get Started"
            onPress={handleGetStarted}
            labelStyle={{ fontFamily: fonts.bold, fontWeight: "700" }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
    paddingHorizontal: 24,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  hero: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
  },
  knight: {
    maxWidth: "100%",
  },
  bottom: {
    gap: 12,
    paddingTop: 4,
  },
  headline: {
    color: "#FFFFFF",
    fontSize: 36,
    lineHeight: 42,
    fontWeight: "700",
    textAlign: "left",
    letterSpacing: -0.5,
  },
  subhead: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 16,
    lineHeight: 24,
    fontStyle: "italic",
    textAlign: "left",
    marginBottom: 4,
  },
});
