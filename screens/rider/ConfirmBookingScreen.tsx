import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../App";

const { height } = Dimensions.get("window");

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "ConfirmBooking">;
  route: RouteProp<RootStackParamList, "ConfirmBooking">;
};

const luxuryMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#212121" }] },
  { elementType: "labels.text.stroke", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#2c2c2c" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#000000" }],
  },
];

export default function ConfirmBookingScreen({ navigation, route }: Props) {
  const { rideType = "Luxury Car", price = 800 } = route.params ?? {};

  const region = {
    latitude: -1.2633,
    longitude: 36.8011,
    latitudeDelta: 0.04,
    longitudeDelta: 0.04,
  };

  return (
    <View style={styles.container}>
      {/* Background Map */}
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          customMapStyle={luxuryMapStyle}
          scrollEnabled={false}
          zoomEnabled={false}
        >
          <Marker coordinate={{ latitude: -1.265, longitude: 36.805 }}>
            <View style={[styles.markerBase, { backgroundColor: "#4285F4" }]} />
          </Marker>
          <Marker coordinate={{ latitude: -1.275, longitude: 36.815 }}>
            <View style={[styles.markerBase, { backgroundColor: "#E53935" }]} />
          </Marker>
          <Polyline
            coordinates={[
              { latitude: -1.265, longitude: 36.805 },
              { latitude: -1.275, longitude: 36.815 },
            ]}
            strokeColor="#FFFFFF"
            strokeWidth={3}
          />
        </MapView>
        <View style={styles.mapOverlay} />
      </View>

      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Centered Modal Content */}
      <View style={styles.centeredView}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Confirm Booking</Text>

          {/* Location Details */}
          <View style={styles.locationContainer}>
            <View style={styles.locationRow}>
              <View style={styles.iconContainer}>
                <View style={styles.gpsCircle} />
              </View>
              <Text style={styles.locationText} numberOfLines={1}>
                Harris Hotel, Nairobi
              </Text>
            </View>

            <View style={styles.verticalConnector}>
              {[1, 2, 3].map((i) => (
                <View key={i} style={styles.connectorDot} />
              ))}
            </View>

            <View style={styles.locationRow}>
              <View style={styles.iconContainer}>
                <View style={styles.pinHead} />
              </View>
              <Text style={styles.locationText} numberOfLines={1}>
                Westlands, Nairobi
              </Text>
            </View>
          </View>

          {/* Ride Details Card */}
          <View style={styles.rideInfoRow}>
            <Image
              source={
                rideType === "Luxury Car"
                  ? require("../../assets/icons/luxury.png")
                  : rideType === "Motorcycle"
                    ? require("../../assets/icons/bike.png")
                    : require("../../assets/icons/Economy.png")
              }
              style={styles.rideIcon}
              resizeMode="contain"
            />
            <View style={styles.rideDetails}>
              <Text style={styles.rideName}>{rideType}</Text>
              <Text style={styles.rideSeats}>🪑 2 seats • Highly Rated</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.currency}>KSh</Text>
              <Text style={styles.priceBig}>{price}</Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={() => navigation.navigate("FindingDriver")}
            >
              <Text style={styles.confirmBtnText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  mapContainer: { ...StyleSheet.absoluteFillObject },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  safeArea: { position: "absolute", top: 0, left: 16 },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  backBtnText: { fontSize: 32, color: "#000", marginTop: -4 },
  markerBase: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#fff",
  },

  // Centering Logic
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 32,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#111",
    textAlign: "center",
    marginBottom: 24,
    letterSpacing: -0.5,
  },

  // Location Layout
  locationContainer: {
    backgroundColor: "#FAFAFA",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconContainer: { width: 24, alignItems: "center" },
  gpsCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#4285F4",
  },
  pinHead: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E53935",
  },
  verticalConnector: {
    marginLeft: 11,
    marginVertical: 4,
    gap: 4,
  },
  connectorDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#DDD",
  },
  locationText: { flex: 1, fontSize: 16, color: "#333", fontWeight: "500" },

  // Ride Info
  rideInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  rideIcon: { width: 70, height: 45, marginRight: 12 },
  rideDetails: { flex: 1 },
  rideName: { fontSize: 18, fontWeight: "800", color: "#111" },
  rideSeats: { fontSize: 12, color: "#777", marginTop: 2 },
  priceContainer: { alignItems: "flex-end" },
  currency: { fontSize: 12, fontWeight: "700", color: "#111" },
  priceBig: { fontSize: 26, fontWeight: "900", color: "#111", lineHeight: 28 },

  // Action Buttons
  actionRow: { flexDirection: "row", gap: 12 },
  cancelBtn: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },
  cancelBtnText: { color: "#666", fontSize: 16, fontWeight: "700" },
  confirmBtn: {
    flex: 1,
    backgroundColor: "#121212",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
  },
  confirmBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
