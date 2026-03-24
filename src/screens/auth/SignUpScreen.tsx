import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { SecondaryButton } from "../../../app/components/SecondaryButton";
import { getSupabaseClient } from "../../lib/supabaseClient";

const BG = "#0B0E13";
const INPUT_BG = "#2C2C2C";
const INPUT_BORDER = "#5A5A5A";
const PLACEHOLDER = "#757575";
const MUTED = "#AAA";
const LINK_BLUE = "#3B82F6";

// Assets from your Figma node 22-88 (Sign Up)
const imgChessium = "https://www.figma.com/api/mcp/asset/d07dd33e-adc2-4b67-b11a-b313d88a0ce2";
const imgBgPrimary = "https://www.figma.com/api/mcp/asset/9660b29c-154b-4671-adc6-f87f168060f2";

export function SignUpScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);

  React.useEffect(() => {
    let cancelled = false;

    async function preload() {
      try {
        await Promise.all([Image.prefetch(imgChessium), Image.prefetch(imgBgPrimary)]);
      } finally {
        if (!cancelled) setAssetsReady(true);
      }
    }

    preload();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSignUp = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const supabase = getSupabaseClient();
      const { error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      router.replace("/sign-in");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign up failed");
    } finally {
      setLoading(false);
    }
  }, [email, password, router]);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {!assetsReady ? (
        <View style={styles.loadingRoot}>
          <ActivityIndicator size="large" color="#3B82F6" />
        </View>
      ) : (
        <>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={StyleSheet.absoluteFill}
          >
            <Image
              source={{ uri: imgChessium }}
              style={styles.logoMark}
              contentFit="cover"
            />
            <Text style={styles.logoText}>Chessium</Text>
            <Text style={styles.title}>Sign Up</Text>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor={PLACEHOLDER}
              style={[styles.input, styles.inputEmail]}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={PLACEHOLDER}
              style={[styles.input, styles.inputPassword]}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Pressable
              accessibilityRole="button"
              onPress={handleSignUp}
              disabled={loading}
              style={({ pressed }) => [
                styles.primaryButton,
                { opacity: pressed || loading ? 0.88 : 1 },
              ]}
            >
              <Image
                source={{ uri: imgBgPrimary }}
                style={styles.buttonBg}
                contentFit="cover"
              />
              <Text style={styles.primaryButtonText}>Sign Up</Text>
              {loading ? (
                <View style={styles.buttonSpinnerOverlay} pointerEvents="none">
                  <ActivityIndicator size="small" color="#FFFFFF" />
                </View>
              ) : null}
            </Pressable>

            <SecondaryButton
              text="Continue with Google"
              onPress={() => {}}
              style={styles.googleButton}
              disabled={loading}
              leftIcon={
                <Image
                  source={require("../../../assets/images/google-logo.png")}
                  style={styles.googleIcon}
                  contentFit="contain"
                />
              }
            />

            <SecondaryButton
              text="Continue as a Guest"
              onPress={() => {}}
              style={styles.guestButton}
              disabled={loading}
            />

            <Text style={styles.bottomTextLeft}>Already have an account?</Text>
            <Pressable
              accessibilityRole="link"
              onPress={() => router.replace("/sign-in")}
              style={styles.bottomLink}
              disabled={loading}
            >
              <Text style={styles.bottomLinkText}>Sign In</Text>
            </Pressable>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </KeyboardAvoidingView>

          {loading ? (
            <View style={styles.loadingOverlay} pointerEvents="none">
              <ActivityIndicator size="large" color="#3B82F6" />
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
    position: "relative",
  },
  logoMark: {
    position: "absolute",
    left: 34,
    top: 30,
    width: 130,
    height: 130,
  },
  logoText: {
    position: "absolute",
    left: 157,
    top: 68,
    fontFamily: "Inter_700Bold",
    fontSize: 36,
    color: "#FAF9F6",
  },
  title: {
    position: "absolute",
    left: 124,
    top: 160,
    fontFamily: "Inter_700Bold",
    fontSize: 38,
    color: "#FFFFFF",
  },
  input: {
    position: "absolute",
    width: 330,
    height: 50,
    backgroundColor: INPUT_BG,
    borderColor: INPUT_BORDER,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 28,
    fontSize: 22,
    fontFamily: "Inter_400Regular",
    color: "#FFFFFF",
    textAlignVertical: "center",
  },
  inputEmail: {
    top: 247,
    left: 31,
  },
  inputPassword: {
    top: 317,
    left: 31,
  },
  primaryButton: {
    position: "absolute",
    left: 32,
    top: 410,
    width: 330,
    height: 60,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryButton: {
    position: "absolute",
    left: 32,
    width: 330,
    height: 60,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  googleButton: {
    position: "absolute",
    left: 32,
    width: 330,
    top: 490,
  },
  guestButton: {
    position: "absolute",
    left: 32,
    width: 330,
    top: 570,
  },
  primaryButtonText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 22,
    color: "#FFFFFF",
  },
  buttonBg: {
    ...StyleSheet.absoluteFillObject,
  },
  googleIcon: {
    width: 40,
    height: 40,
  },
  bottomTextLeft: {
    position: "absolute",
    left: 49,
    top: 668,
    fontFamily: "Inter_500Medium",
    fontSize: 18,
    color: MUTED,
  },
  bottomLink: {
    position: "absolute",
    left: 280,
    top: 667,
  },
  bottomLinkText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 20,
    color: LINK_BLUE,
  },
  errorText: {
    position: "absolute",
    left: 31,
    top: 720,
    width: 330,
    color: "#FF4D4D",
    fontFamily: "Inter_500Medium",
  },
  loadingRoot: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BG,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonSpinnerOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
});

