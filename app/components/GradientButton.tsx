import { LinearGradient } from "expo-linear-gradient";
import {
  Pressable,
  StyleSheet,
  Text,
  type ColorValue,
  type DimensionValue,
  type StyleProp,
  type TextStyle,
} from "react-native";

export type GradientButtonProps = {
  text: string;
  onPress: () => void;
  width?: DimensionValue;
  height?: number;
  /** Left-to-right gradient colors (default: cyan-blue to deep navy) */
  gradientColors?: readonly [ColorValue, ColorValue, ...ColorValue[]];
  labelStyle?: StyleProp<TextStyle>;
};

const DEFAULT_GRADIENT_COLORS = ["#3B82F6", "#2563EB", "#1E3A8A"] as const;

export function GradientButton({
  text,
  onPress,
  width = "100%",
  height = 56,
  gradientColors = DEFAULT_GRADIENT_COLORS,
  labelStyle,
}: GradientButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.pressable,
        { width, height, opacity: pressed ? 0.88 : 1 },
      ]}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.gradient}
      >
        <Text style={[styles.label, labelStyle]}>{text}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 12,
    overflow: "hidden",
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
