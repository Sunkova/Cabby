import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "DriverArrived">;
};

const luxuryMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#212121" }] },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#2c2c2c" }],
  },
];

export default function DriverArrivedScreen({ navigation }: Props) {
  const [showPopup, setShowPopup] = useState(true);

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
          <Marker coordinate={{ latitude: -1.268, longitude: 36.808 }}>
            <Image
              source={require("../../assets/icons/car_top.png")}
              style={styles.mapCarIcon}
            />
          </Marker>
        </MapView>
      </View>

      {/* Verification Prompt Popup */}
      <Modal transparent visible={showPopup} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.popupCard}>
            <View style={styles.popupHeader}>
              <Text style={styles.popupEmoji}>📍</Text>
              <Text style={styles.popupTitle}>Your driver is here!</Text>
            </View>
            <Text style={styles.popupSubtext}>
              Please verify your trip code with Jackson to begin your luxury
              ride.
            </Text>
            <TouchableOpacity
              style={styles.popupBtn}
              onPress={() => {
                setShowPopup(false);
                navigation.navigate("VerificationCode");
              }}
            >
              <Text style={styles.popupBtnText}>Start Verification</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />
        <Text style={styles.headerTitle}>Driver Arrived!</Text>

        <View style={styles.carDisplayContainer}>
          <Image
            source={require("../../assets/icons/luxury.png")}
            style={styles.largeCarImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.driverCard}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
            }}
            style={styles.profilePhoto}
          />
          <View style={styles.driverDetails}>
            <Text style={styles.driverName}>Jackson Ndegwa</Text>
            <View style={styles.infoGrid}>
              <Text style={styles.infoText}>⭐ 5.0</Text>
              <Text style={styles.infoText}>🚗 Mercedes Benz S550</Text>
            </View>
            <View style={styles.infoGrid}>
              <Text style={styles.infoText}>📏 29.5 Km Driven</Text>
              <Text style={styles.infoText}>🆔 KCT 442X</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, styles.msgBtn]}>
            <Text style={styles.btnText}>💬 Message</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.callBtn]}>
            <Text style={styles.btnText}>📞 Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn}>
            <Text style={styles.shareIcon}>🔗</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.cancelBtnText}>Cancel this ride</Text>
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

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  popupCard: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 24,
    width: "100%",
    alignItems: "center",
  },
  popupHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  popupEmoji: { fontSize: 24 },
  popupTitle: { fontSize: 22, fontWeight: "800", color: "#000" },
  popupSubtext: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
  },
  popupBtn: {
    backgroundColor: "#1A1A1A",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    width: "100%",
    alignItems: "center",
  },
  popupBtnText: { color: "#FFF", fontWeight: "700", fontSize: 16 },

  bottomSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  dragHandle: {
    width: 40,
    height: 5,
    backgroundColor: "#E0E0E0",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#000",
    textAlign: "center",
  },
  carDisplayContainer: {
    alignItems: "center",
    height: 130,
    marginVertical: 10,
  },
  largeCarImage: { width: "80%", height: "100%" },
  driverCard: {
    flexDirection: "row",
    padding: 15,
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  profilePhoto: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
  driverDetails: { flex: 1 },
  driverName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#000",
    marginBottom: 4,
  },
  infoGrid: { flexDirection: "row", gap: 15, marginBottom: 2 },
  infoText: { fontSize: 12, color: "#555", fontWeight: "600" },
  actionRow: { flexDirection: "row", gap: 12, marginBottom: 15 },
  actionBtn: {
    flex: 2,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  msgBtn: { backgroundColor: "#007AFF" },
  callBtn: { backgroundColor: "#34C759" },
  shareBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F2F2F7",
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  shareIcon: { fontSize: 20 },
  cancelBtn: {
    backgroundColor: "#A50021",
    borderRadius: 28,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  cancelBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
