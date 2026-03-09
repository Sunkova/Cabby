import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "AccountType">;
};

export default function AccountTypeScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<"rider" | "driver">("rider");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Choose Account Type</Text>
          <Text style={styles.subtitle}>
            How would you like to use the app?
          </Text>
        </View>

        {/* Rider Card */}
        <TouchableOpacity
          style={[styles.card, selected === "rider" && styles.cardSelected]}
          onPress={() => setSelected("rider")}
          activeOpacity={0.85}
        >
          <View style={styles.riderImageContainer}>
            <Image
              source={require("../assets/images/Car2.png")}
              style={styles.cardImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Rider</Text>
            <Text style={styles.cardSubtitle}>
              Request a ride and get to your destination safely with our premium
              fleet.
            </Text>
          </View>
        </TouchableOpacity>

        {/* Driver Card */}
        <TouchableOpacity
          style={[styles.card, selected === "driver" && styles.cardSelected]}
          onPress={() => setSelected("driver")}
          activeOpacity={0.85}
        >
          <View style={styles.driverImageContainer}>
            <Image
              source={require("../assets/images/Car1.png")}
              style={styles.cardImage}
              resizeMode="cover"
            />
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Driver</Text>
            <Text style={styles.cardSubtitle}>
              Earn money by providing rides on your own schedule with low
              commissions.
            </Text>
          </View>
        </TouchableOpacity>

        {/* Continue Button */}
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => navigation.navigate("Home")}
          activeOpacity={0.85}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>

        <Text style={styles.switchNote}>
          You can switch roles later in profile settings.
        </Text>
      </ScrollView>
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
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  header: {
    marginTop: 32,
    marginBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#111",
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: "#999",
  },
  card: {
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: "#E8E8E8",
    marginBottom: 20,
    overflow: "hidden",
    backgroundColor: "#fff",
    // Subtle shadow for luxury feel
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardSelected: {
    borderColor: "#111",
    borderWidth: 2,
    backgroundColor: "#F9F9F9",
  },
  riderImageContainer: {
    height: 160,
    backgroundColor: "#F5F5F5", // Light grey for the car asset
    alignItems: "center",
    justifyContent: "center",
  },
  driverImageContainer: {
    height: 160,
    backgroundColor: "#1A1A1A", // Darker background for interior/driver shot
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  cardTextContainer: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#888",
    lineHeight: 21,
  },
  continueBtn: {
    backgroundColor: "#111",
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  continueBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  switchNote: {
    textAlign: "center",
    fontSize: 13,
    color: "#999",
  },
});
