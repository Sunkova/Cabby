// import React from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   Image,
//   Dimensions,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { NativeStackNavigationProp } from "@react-navigation/native-stack";
// import { RootStackParamList } from "../../App";

// const { width, height } = Dimensions.get("window");

// type Props = {
//   navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
// };

// // Custom UI Components for Icons to match the luxurious aesthetic
// function HamburgerIcon() {
//   return (
//     <View style={{ gap: 5 }}>
//       <View
//         style={{
//           width: 20,
//           height: 2,
//           backgroundColor: "#333",
//           borderRadius: 2,
//         }}
//       />
//       <View
//         style={{
//           width: 20,
//           height: 2,
//           backgroundColor: "#333",
//           borderRadius: 2,
//         }}
//       />
//       <View
//         style={{
//           width: 20,
//           height: 2,
//           backgroundColor: "#333",
//           borderRadius: 2,
//         }}
//       />
//     </View>
//   );
// }

// export default function HomeScreen({ navigation }: Props) {
//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#fff" />

//       {/* Header Row */}
//       <View style={styles.header}>
//         <TouchableOpacity style={styles.menuBtn}>
//           <HamburgerIcon />
//         </TouchableOpacity>
//         <Text style={styles.greeting}>Good morning, Alya</Text>
//         <Image
//           source={{
//             uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
//           }}
//           style={styles.avatar}
//         />
//       </View>

//       <View style={styles.mainContent}>
//         {/* Left Column: Quick Actions centered vertically */}
//         <View style={styles.actionsColumn}>
//           <TouchableOpacity style={styles.quickBtn}>
//             <Image
//               source={require("../../assets/icons/history.png")}
//               style={styles.iconSm}
//             />
//             <Text style={styles.quickBtnText}>History</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.quickBtn}>
//             <Image
//               source={require("../../assets/icons/food.png")}
//               style={styles.iconSm}
//             />
//             <Text style={styles.quickBtnText}>Food</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.quickBtn}>
//             <Image
//               source={require("../../assets/icons/referal.png")}
//               style={styles.iconSm}
//             />
//             <Text style={styles.quickBtnText}>Referal</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Right Side: Car Asset peeking from edge */}
//         <View style={styles.carWrapper}>
//           <Image
//             source={require("../../assets/images/Car.png")}
//             style={styles.carAsset}
//             resizeMode="contain"
//           />
//         </View>
//       </View>

//       {/* Footer: Where to? Section */}
//       <View style={styles.footerSection}>
//         <Text style={styles.whereToLabel}>Where to?</Text>
//         <TouchableOpacity
//           style={styles.searchBar}
//           onPress={() => navigation.navigate("SelectDestination")}
//           activeOpacity={0.8}
//         >
//           <Image
//             source={require("../../assets/icons/location.png")}
//             style={styles.iconSm}
//           />
//           <Text style={styles.searchBarText}>Westlands, Nairobi, 30233</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     height: 70,
//   },
//   menuBtn: {
//     width: 45,
//     height: 45,
//     backgroundColor: "#F5F5F5",
//     borderRadius: 50,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   greeting: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#333",
//   },
//   avatar: {
//     width: 45,
//     height: 45,
//     borderRadius: 22.5,
//     backgroundColor: "#eee",
//   },
//   mainContent: {
//     flex: 1,
//     flexDirection: "row",
//     alignItems: "center", // Centers actionsColumn vertically
//     position: "relative",
//   },
//   actionsColumn: {
//     zIndex: 10,
//     paddingLeft: 20,
//     gap: 15,
//     width: "50%",
//   },
//   quickBtn: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#fff",
//     borderRadius: 15,
//     paddingHorizontal: 20,
//     paddingVertical: 18,
//     gap: 12,
//     // Modern soft shadow
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.05,
//     shadowRadius: 10,
//     elevation: 3,
//   },
//   iconSm: {
//     width: 18,
//     height: 18,
//     tintColor: "#333",
//   },
//   quickBtnText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//   },
//   carWrapper: {
//     position: "absolute",
//     right: -width * 0.3, // Pulls car slightly off screen
//     bottom: -height * 0.1,
//     width: width * 0.75,
//     height: "100%",
//     justifyContent: "center",
//   },
//   carAsset: {
//     width: "100%",
//     height: height * 0.9, // Large presence
//   },
//   footerSection: {
//     paddingHorizontal: 24,
//     paddingBottom: 40,
//   },
//   whereToLabel: {
//     fontSize: 22,
//     fontWeight: "600",
//     color: "#BDBDBD",
//     marginBottom: 15,
//   },
//   searchBar: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F2F2F2",
//     borderRadius: 30,
//     paddingHorizontal: 20,
//     paddingVertical: 18,
//     gap: 12,
//   },
//   locationDot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: "#777",
//   },
//   searchBarText: {
//     fontSize: 16,
//     color: "#444",
//     fontWeight: "500",
//   },
// });
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

const { width, height } = Dimensions.get("window");

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

// Custom UI Components for Icons to match the luxurious aesthetic
function HamburgerIcon() {
  return (
    <View style={{ gap: 5 }}>
      <View
        style={{
          width: 20,
          height: 2,
          backgroundColor: "#333",
          borderRadius: 2,
        }}
      />
      <View
        style={{
          width: 20,
          height: 2,
          backgroundColor: "#333",
          borderRadius: 2,
        }}
      />
      <View
        style={{
          width: 20,
          height: 2,
          backgroundColor: "#333",
          borderRadius: 2,
        }}
      />
    </View>
  );
}

export default function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header Row */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuBtn}>
          <HamburgerIcon />
        </TouchableOpacity>
        <Text style={styles.greeting}>Good morning, Alya</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("Profile")}
          activeOpacity={0.8}
        >
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
            }}
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.mainContent}>
        {/* Left Column: Quick Actions centered vertically */}
        <View style={styles.actionsColumn}>
          <TouchableOpacity style={styles.quickBtn}>
            <Image
              source={require("../../assets/icons/history.png")}
              style={styles.iconSm}
            />
            <Text style={styles.quickBtnText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickBtn}>
            <Image
              source={require("../../assets/icons/food.png")}
              style={styles.iconSm}
            />
            <Text style={styles.quickBtnText}>Food</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickBtn}>
            <Image
              source={require("../../assets/icons/referal.png")}
              style={styles.iconSm}
            />
            <Text style={styles.quickBtnText}>Referal</Text>
          </TouchableOpacity>
        </View>

        {/* Right Side: Car Asset peeking from edge */}
        <View style={styles.carWrapper}>
          <Image
            source={require("../../assets/images/Car.png")}
            style={styles.carAsset}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Footer: Where to? Section */}
      <View style={styles.footerSection}>
        <Text style={styles.whereToLabel}>Where to?</Text>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate("SelectDestination")}
          activeOpacity={0.8}
        >
          <Image
            source={require("../../assets/icons/location.png")}
            style={styles.iconSm}
          />
          <Text style={styles.searchBarText}>Westlands, Nairobi, 30233</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    height: 70,
  },
  menuBtn: {
    width: 45,
    height: 45,
    backgroundColor: "#F5F5F5",
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  greeting: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#eee",
  },
  mainContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center", // Centers actionsColumn vertically
    position: "relative",
  },
  actionsColumn: {
    zIndex: 10,
    paddingLeft: 20,
    gap: 15,
    width: "50%",
  },
  quickBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 12,
    // Modern soft shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  iconSm: {
    width: 18,
    height: 18,
    tintColor: "#333",
  },
  quickBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  carWrapper: {
    position: "absolute",
    right: -width * 0.3, // Pulls car slightly off screen
    bottom: -height * 0.1,
    width: width * 0.75,
    height: "100%",
    justifyContent: "center",
  },
  carAsset: {
    width: "100%",
    height: height * 0.9, // Large presence
  },
  footerSection: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  whereToLabel: {
    fontSize: 22,
    fontWeight: "600",
    color: "#BDBDBD",
    marginBottom: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 12,
  },
  locationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#777",
  },
  searchBarText: {
    fontSize: 16,
    color: "#444",
    fontWeight: "500",
  },
});
