// import React from "react";
// import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
// import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { NativeStackNavigationProp } from "@react-navigation/native-stack";
// import { RootStackParamList } from "../App";

// type Props = {
//   navigation: NativeStackNavigationProp<RootStackParamList, "DriverArriving">;
// };

// const luxuryMapStyle = [
//   { elementType: "geometry", stylers: [{ color: "#212121" }] },
//   { elementType: "labels.text.stroke", stylers: [{ visibility: "off" }] },
//   { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
//   {
//     featureType: "road",
//     elementType: "geometry",
//     stylers: [{ color: "#2c2c2c" }],
//   },
//   {
//     featureType: "water",
//     elementType: "geometry",
//     stylers: [{ color: "#000000" }],
//   },
// ];

// export default function DriverArrivingScreen({ navigation }: Props) {
//   const region = {
//     latitude: -1.268,
//     longitude: 36.808,
//     latitudeDelta: 0.02,
//     longitudeDelta: 0.02,
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.mapContainer}>
//         <MapView
//           provider={PROVIDER_GOOGLE}
//           style={StyleSheet.absoluteFill}
//           initialRegion={region}
//           customMapStyle={luxuryMapStyle}
//         >
//           <Marker coordinate={{ latitude: -1.264, longitude: 36.802 }}>
//             <Image
//               source={require("../assets/icons/car_top.png")}
//               style={styles.mapCarIcon}
//             />
//           </Marker>
//         </MapView>
//         <SafeAreaView style={styles.backBtnWrapper} edges={["top"]}>
//           <TouchableOpacity
//             style={styles.backBtn}
//             onPress={() => navigation.goBack()}
//           >
//             <Text style={styles.backBtnText}>‹</Text>
//           </TouchableOpacity>
//         </SafeAreaView>
//       </View>

//       <View style={styles.bottomSheet}>
//         <View style={styles.dragHandle} />

//         {/* Driver Profile & Car Header Row */}
//         <View style={styles.headerRow}>
//           <Image
//             source={{
//               uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
//             }}
//             style={styles.profilePhoto}
//           />
//           <View style={styles.driverInfo}>
//             <Text style={styles.driverName}>Jackson Ndegwa</Text>
//             <Text style={styles.carModel}>Mercedes Benz S550</Text>
//             <View style={styles.ratingRow}>
//               <Text style={styles.ratingText}>5.0</Text>
//               <Text style={styles.starIcon}>⭐</Text>
//             </View>
//           </View>
//           <View style={styles.carPlateDetails}>
//             <Image
//               source={require("../assets/icons/luxury.png")}
//               style={styles.headerCarImage}
//               resizeMode="contain"
//             />
//             <Text style={styles.plateText}>KCT 442X</Text>
//           </View>
//         </View>

//         {/* Arrival & Price Stats */}
//         <View style={styles.statsRow}>
//           <View style={styles.statBox}>
//             <Text style={styles.statLabel}>ARRIVING IN</Text>
//             <Text style={styles.statValue}>8 mins</Text>
//           </View>
//           <View style={styles.statBox}>
//             <Text style={styles.statLabel}>PRICE</Text>
//             <Text style={styles.statValue}>Ksh 800</Text>
//           </View>
//         </View>

//         {/* Actions */}
//         <View style={styles.actionRow}>
//           <TouchableOpacity style={[styles.actionBtn, styles.msgBtn]}>
//             <Text style={styles.btnText}>💬 Message</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={[styles.actionBtn, styles.callBtn]}>
//             <Text style={styles.btnText}>📞 Call</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.shareBtn}>
//             <Text style={styles.shareIcon}>🔗</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={styles.cancelBtn}
//           onPress={() => navigation.navigate("Home")}
//         >
//           <Text style={styles.cancelBtnText}>Cancel this ride</Text>
//         </TouchableOpacity>
//         <SafeAreaView edges={["bottom"]} />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#000" },
//   mapContainer: { flex: 1 },
//   mapCarIcon: { width: 35, height: 35, resizeMode: "contain" },
//   backBtnWrapper: { position: "absolute", top: 10, left: 16 },
//   backBtn: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     backgroundColor: "#fff",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   backBtnText: { fontSize: 32, color: "#000", marginTop: -4 },
//   bottomSheet: {
//     backgroundColor: "#fff",
//     borderTopLeftRadius: 32,
//     borderTopRightRadius: 32,
//     paddingHorizontal: 20,
//     paddingTop: 12,
//   },
//   dragHandle: {
//     width: 40,
//     height: 5,
//     backgroundColor: "#E0E0E0",
//     borderRadius: 3,
//     alignSelf: "center",
//     marginBottom: 20,
//   },
//   headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 25 },
//   profilePhoto: { width: 60, height: 60, borderRadius: 30 },
//   driverInfo: { flex: 1, marginLeft: 12 },
//   driverName: { fontSize: 18, fontWeight: "800", color: "#000" },
//   carModel: { fontSize: 13, color: "#555" },
//   ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 2 },
//   ratingText: { fontSize: 13, color: "#888", marginRight: 2 },
//   starIcon: { fontSize: 12, color: "#FFD700" },
//   carPlateDetails: { alignItems: "center" },
//   headerCarImage: { width: 70, height: 40 },
//   plateText: { fontSize: 12, color: "#888", fontWeight: "700" },
//   statsRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 25,
//     paddingHorizontal: 5,
//   },
//   statLabel: { fontSize: 12, color: "#AAA", fontWeight: "700" },
//   statValue: { fontSize: 20, fontWeight: "800", color: "#000", marginTop: 4 },
//   actionRow: { flexDirection: "row", gap: 12, marginBottom: 15 },
//   actionBtn: {
//     flex: 2,
//     height: 56,
//     borderRadius: 28,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   msgBtn: { backgroundColor: "#007AFF" },
//   callBtn: { backgroundColor: "#34C759" },
//   shareBtn: {
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//     backgroundColor: "#F2F2F7",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
//   shareIcon: { fontSize: 20 },
//   cancelBtn: {
//     backgroundColor: "#A50021",
//     borderRadius: 28,
//     height: 56,
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 10,
//   },
//   cancelBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
// });
import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "DriverArriving">;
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

export default function DriverArrivingScreen({ navigation }: Props) {
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    if (secondsLeft <= 0) {
      navigation.navigate("DriverArrived");
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft, navigation]);

  const region = {
    latitude: -1.268,
    longitude: 36.808,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          customMapStyle={luxuryMapStyle}
        >
          <Marker coordinate={{ latitude: -1.264, longitude: 36.802 }}>
            <Image
              source={require("../../assets/icons/car_top.png")}
              style={styles.mapCarIcon}
            />
          </Marker>
        </MapView>
        <SafeAreaView style={styles.backBtnWrapper} edges={["top"]}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>‹</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      <View style={styles.bottomSheet}>
        <View style={styles.dragHandle} />

        {/* Driver Profile & Car Header Row */}
        <View style={styles.headerRow}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
            }}
            style={styles.profilePhoto}
          />
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>Jackson Ndegwa</Text>
            <Text style={styles.carModel}>Mercedes Benz S550</Text>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingText}>5.0</Text>
              <Text style={styles.starIcon}>⭐</Text>
            </View>
          </View>
          <View style={styles.carPlateDetails}>
            <Image
              source={require("../../assets/icons/luxury.png")}
              style={styles.headerCarImage}
              resizeMode="contain"
            />
            <Text style={styles.plateText}>KCT 442X</Text>
          </View>
        </View>

        {/* Arrival & Price Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>ARRIVING IN</Text>
            <Text style={styles.statValue}>{secondsLeft} secs</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>PRICE</Text>
            <Text style={styles.statValue}>Ksh 800</Text>
          </View>
        </View>

        {/* Actions */}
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
  backBtnWrapper: { position: "absolute", top: 10, left: 16 },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  backBtnText: { fontSize: 32, color: "#000", marginTop: -4 },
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
    marginBottom: 20,
  },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 25 },
  profilePhoto: { width: 60, height: 60, borderRadius: 30 },
  driverInfo: { flex: 1, marginLeft: 12 },
  driverName: { fontSize: 18, fontWeight: "800", color: "#000" },
  carModel: { fontSize: 13, color: "#555" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  ratingText: { fontSize: 13, color: "#888", marginRight: 2 },
  starIcon: { fontSize: 12, color: "#FFD700" },
  carPlateDetails: { alignItems: "center" },
  headerCarImage: { width: 70, height: 40 },
  plateText: { fontSize: 12, color: "#888", fontWeight: "700" },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
    paddingHorizontal: 5,
  },
  statLabel: { fontSize: 12, color: "#AAA", fontWeight: "700" },
  statValue: { fontSize: 20, fontWeight: "800", color: "#000", marginTop: 4 },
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
