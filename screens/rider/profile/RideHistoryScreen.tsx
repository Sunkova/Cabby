import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "RideHistory">;
};

type Tab = "Upcoming" | "Past";

// Dark map thumbnail built from views
function MapThumbnail() {
  return (
    <View style={mapStyles.container}>
      <View style={mapStyles.road1} />
      <View style={mapStyles.road2} />
      <View style={mapStyles.road3} />
      <View style={mapStyles.road4} />
      <View style={mapStyles.road5} />
      <View style={mapStyles.road6} />
      <View style={mapStyles.block1} />
      <View style={mapStyles.block2} />
    </View>
  );
}

const mapStyles = StyleSheet.create({
  container: {
    width: "100%",
    height: 160,
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  road1: { position: "absolute", top: "35%", left: 0, right: 0, height: 8, backgroundColor: "#3A3A3C" },
  road2: { position: "absolute", top: "60%", left: 0, right: 0, height: 6, backgroundColor: "#3A3A3C" },
  road3: { position: "absolute", top: "75%", left: 0, right: 0, height: 5, backgroundColor: "#3A3A3C" },
  road4: { position: "absolute", top: 0, bottom: 0, left: "30%", width: 7, backgroundColor: "#3A3A3C" },
  road5: { position: "absolute", top: 0, bottom: 0, left: "55%", width: 6, backgroundColor: "#3A3A3C" },
  road6: { position: "absolute", top: 0, bottom: 0, left: "78%", width: 5, backgroundColor: "#3A3A3C" },
  block1: { position: "absolute", top: "10%", left: "32%", width: 20, height: 20, backgroundColor: "#444" },
  block2: { position: "absolute", top: "40%", left: "57%", width: 16, height: 16, backgroundColor: "#444" },
});

// Car icon for upcoming rides
function CarCircleIcon() {
  return (
    <View style={carIconStyles.circle}>
      <View style={carIconStyles.body}>
        <View style={carIconStyles.roof} />
        <View style={carIconStyles.wheelRow}>
          <View style={carIconStyles.wheel} />
          <View style={carIconStyles.wheel} />
        </View>
      </View>
    </View>
  );
}

const carIconStyles = StyleSheet.create({
  circle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#EBEBEB",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    width: 28,
    height: 16,
    backgroundColor: "#555",
    borderRadius: 3,
    position: "relative",
  },
  roof: {
    position: "absolute",
    top: -8,
    left: 5,
    width: 16,
    height: 10,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    backgroundColor: "#555",
  },
  wheelRow: {
    position: "absolute",
    bottom: -4,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 3,
  },
  wheel: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#333" },
});

// Upcoming ride card
function UpcomingCard() {
  return (
    <View style={styles.rideCard}>
      <View style={upcomingStyles.topRow}>
        <CarCircleIcon />
        <View style={upcomingStyles.carInfo}>
          <Text style={upcomingStyles.carName}>Tesla Model Y</Text>
          <Text style={upcomingStyles.carSub}>Premium Tier . KDC 442L</Text>
        </View>
        <View style={upcomingStyles.etaBadge}>
          <Text style={upcomingStyles.etaText}>IN 12MINS</Text>
        </View>
      </View>

      {/* Route */}
      <View style={upcomingStyles.routeRow}>
        <View style={upcomingStyles.routeDots}>
          <View style={upcomingStyles.dotEmpty} />
          <View style={upcomingStyles.routeLine} />
          <View style={upcomingStyles.dotFilled} />
        </View>
        <View style={upcomingStyles.routeAddresses}>
          <View style={upcomingStyles.addressBlock}>
            <Text style={upcomingStyles.addressLabel}>Pickup</Text>
            <Text style={upcomingStyles.addressText}>Westlands , Nairobi</Text>
          </View>
          <View style={upcomingStyles.addressBlock}>
            <Text style={upcomingStyles.addressLabel}>Destination</Text>
            <Text style={upcomingStyles.addressText}>Kenya National Archive, Nairobi CBD</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={upcomingStyles.trackBtn} activeOpacity={0.85}>
        <Text style={upcomingStyles.trackBtnText}>Track Ride</Text>
      </TouchableOpacity>
    </View>
  );
}

const upcomingStyles = StyleSheet.create({
  topRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 20 },
  carInfo: { flex: 1 },
  carName: { fontSize: 17, fontWeight: "800", color: "#111" },
  carSub: { fontSize: 13, color: "#888", marginTop: 2 },
  etaBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  etaText: { fontSize: 11, fontWeight: "700", color: "#2E7D32" },
  routeRow: { flexDirection: "row", gap: 14, marginBottom: 20 },
  routeDots: { alignItems: "center", paddingTop: 4, width: 12 },
  dotEmpty: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#AAA",
    backgroundColor: "transparent",
  },
  routeLine: { width: 2, flex: 1, backgroundColor: "#DDD", minHeight: 28 },
  dotFilled: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#111" },
  routeAddresses: { flex: 1, justifyContent: "space-between", gap: 16 },
  addressBlock: {},
  addressLabel: { fontSize: 12, color: "#AAA", marginBottom: 2 },
  addressText: { fontSize: 14, fontWeight: "600", color: "#111" },
  trackBtn: {
    backgroundColor: "#1A1A1A",
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 28,
  },
  trackBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});

// Past ride card
function PastCard() {
  return (
    <View style={styles.rideCard}>
      <MapThumbnail />
      <View style={pastStyles.infoSection}>
        <Text style={pastStyles.destination}>Kenya National Archive, Nairobi CBD</Text>
        <View style={pastStyles.metaRow}>
          <View style={pastStyles.metaDot} />
          <Text style={pastStyles.metaText}>18 Jan .  11:09</Text>
        </View>
        <Text style={pastStyles.price}>KES 330.00</Text>
        <TouchableOpacity style={pastStyles.rebookBtn} activeOpacity={0.85}>
          <Text style={pastStyles.rebookText}>Rebook</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const pastStyles = StyleSheet.create({
  infoSection: { paddingTop: 16 },
  destination: { fontSize: 16, fontWeight: "700", color: "#111", marginBottom: 8 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 6 },
  metaDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#111" },
  metaText: { fontSize: 13, color: "#888" },
  price: { fontSize: 14, color: "#333", fontWeight: "600", marginBottom: 14 },
  rebookBtn: {
    backgroundColor: "#1A1A1A",
    borderRadius: 30,
    paddingVertical: 13,
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 32,
  },
  rebookText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});

export default function RideHistoryScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Upcoming");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Rides</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tab Toggle */}
      <View style={styles.tabContainer}>
        <View style={styles.tabPill}>
          {(["Upcoming", "Past"] as Tab[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Section Title */}
        <Text style={styles.sectionTitle}>
          {activeTab === "Upcoming" ? "ACTIVE & SCHEDULED" : "PAST RIDES"}
        </Text>

        {/* Ride Cards */}
        {activeTab === "Upcoming" ? <UpcomingCard /> : <PastCard />}

        {/* Search History */}
        <View style={styles.searchHistorySection}>
          <TouchableOpacity style={styles.searchHistoryHeader}>
            <Text style={styles.searchHistoryArrow}>⌄</Text>
            <Text style={styles.searchHistoryLabel}>SEARCH HISTORY</Text>
          </TouchableOpacity>
          <View style={styles.searchHistoryItem}>
            <View style={styles.pinDot} />
            <Text style={styles.searchHistoryText}>Westlands, Nairobi, 30233</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
  },
  backBtnText: { fontSize: 26, color: "#111", lineHeight: 30, fontWeight: "300" },
  headerTitle: { fontSize: 17, fontWeight: "700", color: "#111" },

  tabContainer: { paddingHorizontal: 20, marginBottom: 20 },
  tabPill: {
    flexDirection: "row",
    backgroundColor: "#EBEBEB",
    borderRadius: 50,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 50,
  },
  tabActive: { backgroundColor: "#fff" },
  tabText: { fontSize: 15, fontWeight: "600", color: "#888" },
  tabTextActive: { color: "#111" },

  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },

  sectionTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111",
    letterSpacing: 0.5,
    marginBottom: 14,
  },

  rideCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    padding: 16,
    marginBottom: 16,
  },

  searchHistorySection: { marginTop: 24 },
  searchHistoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  searchHistoryArrow: { fontSize: 16, color: "#888" },
  searchHistoryLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#AAA",
    letterSpacing: 0.8,
  },
  searchHistoryItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  pinDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#888",
  },
  searchHistoryText: { fontSize: 14, color: "#666" },
});
