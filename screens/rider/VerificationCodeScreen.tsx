import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "VerificationCode">;
};

const luxuryMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#212121" }] },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#2c2c2c" }],
  },
];

export default function VerificationCodeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={StyleSheet.absoluteFill}
          initialRegion={{
            latitude: -1.268,
            longitude: 36.808,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          }}
          customMapStyle={luxuryMapStyle}
        >
          <Marker coordinate={{ latitude: -1.264, longitude: 36.802 }}>
            <Image
              source={require("../../assets/icons/car_top.png")}
              style={styles.mapCarIcon}
            />
          </Marker>
        </MapView>
      </View>

      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        <Text style={styles.headerTitle}>Enter Verification Code</Text>

        <View style={styles.otpContainer}>
          {[1, 2, 3, 4].map((_, i) => (
            <TextInput
              key={i}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
            />
          ))}
        </View>

        <Text style={styles.subText}>
          Ask your driver for the code to start your trip safely
        </Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate("DestinationArrival")}
        >
          <Text style={styles.primaryBtnText}>Verify & Start Trip</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resendBtn}>
          <Text style={styles.resendText}>
            Didn’t receive the OTP?{" "}
            <Text style={styles.linkText}>Resend OTP</Text>
          </Text>
        </TouchableOpacity>
        <SafeAreaView edges={["bottom"]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  mapContainer: { flex: 1 },
  mapCarIcon: { width: 45, height: 45, resizeMode: "contain" },
  bottomSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  dragHandle: {
    width: 40,
    height: 5,
    backgroundColor: "#E0E0E0",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#000",
    textAlign: "center",
    marginBottom: 20,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  otpInput: {
    width: 65,
    height: 65,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 12,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "700",
  },
  subText: {
    textAlign: "center",
    color: "#888",
    fontSize: 14,
    marginBottom: 30,
    lineHeight: 20,
  },
  primaryBtn: {
    backgroundColor: "#1A1A1A",
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  primaryBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  resendBtn: { alignItems: "center", marginBottom: 10 },
  resendText: { color: "#888", fontSize: 13 },
  linkText: {
    color: "#000",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});
