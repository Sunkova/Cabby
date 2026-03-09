import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Login">;
};

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Get Started</Text>
            <Text style={styles.subtitle}>
              Please login or sign up to continue using our app.
            </Text>
          </View>

          {/* Email Input & Continue Action */}
          <View style={styles.inputWrapper}>
            <View style={styles.inputContainer}>
              <View style={styles.inputIcon}>
                <View style={styles.locationDot} />
                <View style={styles.locationPin} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <TouchableOpacity
              style={styles.continueBtn}
              onPress={() => navigation.navigate("AccountType")}
              activeOpacity={0.85}
            >
              <Text style={styles.continueBtnText}>Continue</Text>
            </TouchableOpacity>
          </View>

          {/* OR Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.85}>
              <Text style={styles.googleG}>G</Text>
              <Text style={styles.socialBtnText}>Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.85}>
              <View style={styles.fbIcon}>
                <Text style={styles.fbF}>f</Text>
              </View>
              <Text style={styles.socialBtnText}>Facebook</Text>
            </TouchableOpacity>
          </View>

          {/* Terms and Privacy */}
          <View style={styles.termsRow}>
            <View style={styles.checkboxFilled}>
              <Text style={styles.checkMark}>✓</Text>
            </View>
            <Text style={styles.termsText}>
              By continuing, you agree to our{" "}
              <Text style={styles.termsBold}>Terms of Service</Text> and{" "}
              <Text style={styles.termsBold}>Privacy Policy</Text>.
            </Text>
          </View>

          {/* The "Half-Car" Peeking Effect */}
          <View style={styles.carImageContainer}>
            <Image
              source={require("../assets/images/Car.png")}
              style={styles.carImage}
              resizeMode="contain"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  titleSection: {
    marginTop: 48,
    marginBottom: 36,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#111",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#999",
    lineHeight: 22,
  },
  inputWrapper: {
    gap: 12,
    marginBottom: 28,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 50,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },
  inputIcon: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  locationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#888",
    position: "absolute",
    top: 0,
  },
  locationPin: {
    width: 2,
    height: 10,
    backgroundColor: "#888",
    position: "absolute",
    bottom: 0,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#111",
  },
  continueBtn: {
    backgroundColor: "#111",
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: "center",
  },
  continueBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  dividerText: {
    marginHorizontal: 14,
    color: "#BDBDBD",
    fontSize: 13,
    fontWeight: "500",
    letterSpacing: 1,
  },
  socialContainer: {
    gap: 12,
    marginBottom: 24,
  },
  socialBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    paddingVertical: 16,
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    backgroundColor: "#fff",
  },
  googleG: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4285F4",
    marginRight: 10,
    fontStyle: "italic",
  },
  fbIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#1877F2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  fbF: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 14,
  },
  socialBtnText: {
    fontSize: 15,
    color: "#111",
    fontWeight: "500",
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 32,
  },
  checkboxFilled: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 1,
  },
  checkMark: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    color: "#888",
    lineHeight: 20,
  },
  termsBold: {
    color: "#111",
    fontWeight: "700",
  },
  carImageContainer: {
    height: 360, // We set a small height to "mask" the image
    overflow: "hidden", // This cuts off anything outside the 90px height
    marginTop: "auto", // Pushes it to the very bottom
    alignItems: "center",
  },
  carImage: {
    width: "100%",
    height: 720, // The actual size of the asset
    // Since the container is 90px and the image is 180px,
    // the bottom 90px of the car will be hidden.
  },
});
