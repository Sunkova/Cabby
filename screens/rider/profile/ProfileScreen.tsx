import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Profile">;
};

function BackBtn({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.circleBtn} onPress={onPress}>
      <Text style={styles.circleBtnText}>‹</Text>
    </TouchableOpacity>
  );
}

function GearBtn() {
  return (
    <TouchableOpacity style={styles.circleBtn}>
      <Image
        source={require("../../../assets/icons/settings.png")}
        style={{ width: 20, height: 20, tintColor: "#333" }}
      />
    </TouchableOpacity>
  );
}

function ChevronRight() {
  return (
    <Image
      source={require("../../../assets/icons/right.png")}
      style={{ width: 8, height: 8, tintColor: "#C7C7CC" }}
    />
  );
}

export default function ProfileScreen({ navigation }: Props) {
  const [driverMode, setDriverMode] = useState(true);

  const stats = [
    { value: "25", label: "Trips" },
    { value: "3", label: "Saved Places" },
    { value: "2", label: "Cards Saved" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <BackBtn onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Profile</Text>
        <GearBtn />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar + Name */}
        <View style={styles.profileSection}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
            }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>Alya</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {stats.map((s, i) => (
            <View
              key={i}
              style={[
                styles.statCard,
                i < stats.length - 1 && styles.statCardBorder,
              ]}
            >
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Account Management */}
        <Text style={styles.sectionLabel}>Account Management</Text>
        <View style={styles.menuGroup}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("EditInfo" as any)}
          >
            <View style={styles.menuLeft}>
              <Image
                source={require("../../../assets/icons/user.png")}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Personal Information</Text>
            </View>
            <ChevronRight />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("Wallet" as any)}
          >
            <View style={styles.menuLeft}>
              <Image
                source={require("../../../assets/icons/wallet.png")}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Payment & Wallet</Text>
            </View>
            <ChevronRight />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Image
                source={require("../../../assets/icons/car_top.png")}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>
                Vehicle Information{" "}
                <Text style={styles.menuSubText}>(Drive Mode)</Text>
              </Text>
            </View>
            <ChevronRight />
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionLabel}>Recent Activity</Text>
        <View style={styles.menuGroup}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("RideHistory" as any)}
          >
            <View style={styles.menuLeft}>
              <Image
                source={require("../../../assets/icons/history.png")}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Trip History</Text>
            </View>
            <ChevronRight />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("Promos" as any)}
          >
            <View style={styles.menuLeft}>
              <Image
                source={require("../../../assets/icons/gift.png")}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Promos & Referrals</Text>
            </View>
            <ChevronRight />
          </TouchableOpacity>
        </View>

        {/* Account Type */}
        <Text style={styles.sectionLabel}>Account type</Text>
        <View style={styles.menuGroup}>
          <View style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Image
                source={require("../../../assets/icons/mingcute_steering-wheel-fill.png")}
                style={styles.menuIcon}
              />
              <Text style={styles.menuText}>Driver Account</Text>
            </View>
            <Switch
              value={driverMode}
              onValueChange={setDriverMode}
              trackColor={{ false: "#E0E0E0", true: "#1A1A1A" }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Log Out */}
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F2F7" },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  circleBtnText: {
    fontSize: 26,
    color: "#111",
    lineHeight: 30,
    fontWeight: "300",
  },
  headerTitle: { fontSize: 17, fontWeight: "700", color: "#111" },

  // Profile
  profileSection: { alignItems: "center", paddingVertical: 20 },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: "#fff",
  },
  userName: { fontSize: 22, fontWeight: "800", color: "#111" },

  // Stats
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 24,
    overflow: "hidden",
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 16,
  },
  statCardBorder: {
    borderRightWidth: 1,
    borderRightColor: "#F0F0F0",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111",
    marginBottom: 3,
  },
  statLabel: { fontSize: 12, color: "#888", fontWeight: "500" },

  // Section label
  sectionLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111",
    marginHorizontal: 20,
    marginBottom: 8,
  },

  // Menu group
  menuGroup: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 24,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  menuDivider: { height: 1, backgroundColor: "#F5F5F5", marginLeft: 18 },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 14, flex: 1 },
  menuIcon: {
    width: 24,
    height: 24,
    tintColor: "#333",
  },
  menuText: { fontSize: 15, fontWeight: "500", color: "#111" },
  menuSubText: { fontSize: 14, color: "#999", fontWeight: "400" },
  chevron: { fontSize: 22, color: "#C7C7CC", fontWeight: "300" },

  // Logout
  logoutBtn: {
    marginHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#FF3B30",
    alignItems: "center",
  },
  logoutText: { color: "#FF3B30", fontWeight: "700", fontSize: 16 },
});
