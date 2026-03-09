import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    "DestinationArrival"
  >;
};

export default function DestinationArrivalScreen({ navigation }: Props) {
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
          customMapStyle={[
            { elementType: "geometry", stylers: [{ color: "#212121" }] },
          ]}
        />
      </View>

      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        <Text style={styles.headerTitle}>You have arrived!</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Duration</Text>
            <Text style={styles.statValue}>24 Mins</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>12.5 Km</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate("Payment")}
        >
          <Text style={styles.primaryBtnText}>Continue to Payment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.reportBtn}>
          <Text style={styles.reportText}>Report an issue</Text>
        </TouchableOpacity>
        <SafeAreaView edges={["bottom"]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  mapContainer: { flex: 1 },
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
    fontSize: 26,
    fontWeight: "800",
    color: "#000",
    textAlign: "center",
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
  },
  statBox: { flex: 1, paddingLeft: 10 },
  statLabel: {
    fontSize: 14,
    color: "#AAA",
    fontWeight: "600",
    marginBottom: 8,
  },
  statValue: { fontSize: 22, fontWeight: "800", color: "#000" },
  primaryBtn: {
    backgroundColor: "#1A1A1A",
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  primaryBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  reportBtn: { alignItems: "center", marginBottom: 10 },
  reportText: { color: "#888", fontSize: 14, textDecorationLine: "underline" },
});
