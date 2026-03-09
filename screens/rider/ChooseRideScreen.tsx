import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Image,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

const { height } = Dimensions.get("window");

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "ChooseRide">;
};

type RideType = "economy" | "luxury" | "motorcycle";

const rideOptions = [
  {
    id: "economy" as RideType,
    name: "Economy",
    seats: 4,
    loves: "60+",
    price: 450,
    image: require("../../assets/icons/Economy.png"),
  },
  {
    id: "luxury" as RideType,
    name: "Luxury Car",
    seats: 2,
    loves: "180+",
    price: 800,
    image: require("../../assets/icons/luxury.png"),
  },
  {
    id: "motorcycle" as RideType,
    name: "Motorcycle",
    seats: 1,
    loves: "40+",
    price: 200,
    image: require("../../assets/icons/bike.png"),
  },
];

// Custom Dark Map Style for a high-end "Versace/LV" feel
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
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#3c3c3c" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#000000" }],
  },
];

export default function ChooseRideScreen({ navigation }: Props) {
  const [selectedRide, setSelectedRide] = useState<RideType>("economy");

  // Coordinates for Westlands and CBD area
  const [region] = useState({
    latitude: -1.2633,
    longitude: 36.8011,
    latitudeDelta: 0.04,
    longitudeDelta: 0.04,
  });

  const selectedOption = rideOptions.find((r) => r.id === selectedRide)!;

  return (
    <View style={styles.container}>
      {/* Real Interactive Map - NO IMAGE PLACEHOLDERS */}
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          customMapStyle={luxuryMapStyle}
        >
          {/* Pickup Marker (Blue) */}
          <Marker coordinate={{ latitude: -1.265, longitude: 36.805 }}>
            <View style={[styles.markerBase, { backgroundColor: "#4285F4" }]}>
              <View style={styles.markerInner} />
            </View>
          </Marker>

          {/* Drop-off Marker (Red) */}
          <Marker coordinate={{ latitude: -1.275, longitude: 36.815 }}>
            <View style={[styles.markerBase, { backgroundColor: "#E53935" }]}>
              <View style={styles.markerInner} />
            </View>
          </Marker>

          <Polyline
            coordinates={[
              { latitude: -1.265, longitude: 36.805 },
              { latitude: -1.275, longitude: 36.815 },
            ]}
            strokeColor="#FFFFFF"
            strokeWidth={4}
          />
        </MapView>

        {/* Back button */}
        <SafeAreaView style={styles.backBtnWrapper} edges={["top"]}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>‹</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      {/* Bottom Sheet */}
      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.rideList}
        >
          {rideOptions.map((option) => {
            const isSelected = selectedRide === option.id;
            return (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.rideOption,
                  isSelected && styles.rideOptionSelected,
                ]}
                onPress={() => setSelectedRide(option.id)}
                activeOpacity={0.9}
              >
                <View style={styles.rideCarIcon}>
                  <Image
                    source={option.image}
                    style={styles.rideImage}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.rideInfo}>
                  <Text
                    style={[styles.rideName, isSelected && styles.textWhite]}
                  >
                    {option.name}
                  </Text>
                  <View style={styles.rideMetaRow}>
                    <Text
                      style={[
                        styles.rideMeta,
                        isSelected && styles.textLightGray,
                      ]}
                    >
                      🪑 {option.seats} seats
                    </Text>
                    <Text
                      style={[
                        styles.rideMeta,
                        isSelected && styles.textLightGray,
                      ]}
                    >
                      ❤️ {option.loves} people love this
                    </Text>
                  </View>
                </View>
                <Text
                  style={[styles.ridePrice, isSelected && styles.textWhite]}
                >
                  KSh <Text style={styles.ridePriceBig}>{option.price}</Text>
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.bookBtnContainer}>
          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() =>
              navigation.navigate("ConfirmBooking", {
                rideType: selectedOption.name,
                price: selectedOption.price,
              })
            }
          >
            <Text style={styles.bookBtnText}>Book {selectedOption.name}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1C1C1E" },
  mapContainer: { flex: 1 },
  backBtnWrapper: { position: "absolute", top: 10, left: 16 },
  backBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  backBtnText: { fontSize: 32, color: "#000", marginTop: -4 },
  markerBase: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 3,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },
  markerInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#fff",
  },
  bottomSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 12,
    paddingBottom: 24,
    elevation: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  dragHandle: {
    width: 50,
    height: 5,
    backgroundColor: "#E0E0E0",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 15,
  },
  rideList: { maxHeight: height * 0.35 },
  rideOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  rideOptionSelected: {
    backgroundColor: "#6e6e6e",
    borderBottomColor: "transparent",
  },
  rideCarIcon: { width: 75, height: 50, marginRight: 15 },
  rideImage: { width: "100%", height: "100%" },
  rideInfo: { flex: 1 },
  rideName: { fontSize: 18, fontWeight: "700", color: "#000" },
  rideMetaRow: { marginTop: 2 },
  rideMeta: { fontSize: 13, color: "#777" },
  textWhite: { color: "#FFF" },
  textLightGray: { color: "#CCC" },
  ridePrice: { fontSize: 16, color: "#000", fontWeight: "600" },
  ridePriceBig: { fontSize: 26, fontWeight: "800" },
  bookBtnContainer: { paddingHorizontal: 24, paddingTop: 12 },
  bookBtn: {
    backgroundColor: "#121212",
    borderRadius: 100,
    paddingVertical: 20,
    alignItems: "center",
  },
  bookBtnText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
