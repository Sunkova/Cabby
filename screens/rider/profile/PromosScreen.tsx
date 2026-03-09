import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Share,
  ScrollView,
  Clipboard,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Promos">;
};

function ChevronRight() {
  return <Text style={{ fontSize: 20, color: "#C7C7CC" }}>›</Text>;
}

function GridIcon() {
  return (
    <View style={gridIconStyles.container}>
      {[0, 1, 2, 3, 5, 6, 7, 8].map((i) => (
        <View key={i} style={gridIconStyles.cell} />
      ))}
    </View>
  );
}

const gridIconStyles = StyleSheet.create({
  container: {
    width: 32,
    height: 32,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
    padding: 4,
    borderWidth: 1.5,
    borderColor: "#888",
    borderRadius: 4,
  },
  cell: {
    width: 6,
    height: 6,
    backgroundColor: "#888",
    borderRadius: 1,
  },
});

function PlusIcon() {
  return (
    <View style={plusIconStyles.container}>
      <View style={plusIconStyles.h} />
      <View style={plusIconStyles.v} />
    </View>
  );
}

const plusIconStyles = StyleSheet.create({
  container: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  h: { width: 16, height: 2, backgroundColor: "#333", borderRadius: 1, position: "absolute" },
  v: { width: 2, height: 16, backgroundColor: "#333", borderRadius: 1, position: "absolute" },
});

function WarningIcon() {
  return (
    <View style={warnStyles.container}>
      <View style={warnStyles.triangle} />
      <Text style={warnStyles.exclaim}>!</Text>
    </View>
  );
}

const warnStyles = StyleSheet.create({
  container: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  triangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 13,
    borderRightWidth: 13,
    borderBottomWidth: 22,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "transparent",
    borderStyle: "solid",
    position: "absolute",
    borderWidth: 1,
    borderColor: "#555",
    borderRadius: 2,
  },
  exclaim: { fontSize: 13, fontWeight: "800", color: "#555" },
});

function ShareIcon() {
  return (
    <View style={shareIconStyles.container}>
      <View style={shareIconStyles.center} />
      <View style={[shareIconStyles.node, { top: 4, left: 0 }]} />
      <View style={[shareIconStyles.node, { top: 4, right: 0 }]} />
      <View style={[shareIconStyles.node, { bottom: 2, left: "38%" as any }]} />
      <View style={shareIconStyles.line1} />
      <View style={shareIconStyles.line2} />
    </View>
  );
}

const shareIconStyles = StyleSheet.create({
  container: { width: 24, height: 24, position: "relative" },
  center: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#fff", position: "absolute", top: "37%", left: "37%" },
  node: { position: "absolute", width: 6, height: 6, borderRadius: 3, backgroundColor: "#fff" },
  line1: { position: "absolute", width: 14, height: 1.5, backgroundColor: "#fff", top: "28%", left: "8%", transform: [{ rotate: "-30deg" }] },
  line2: { position: "absolute", width: 14, height: 1.5, backgroundColor: "#fff", bottom: "22%", left: "8%", transform: [{ rotate: "30deg" }] },
});

const REFERRAL_CODE = "ALYA_CABBY";

export default function PromosScreen({ navigation }: Props) {
  const copyCode = () => {
    // Clipboard.setString(REFERRAL_CODE);
    Alert.alert("Copied!", `${REFERRAL_CODE} copied to clipboard.`);
  };

  const onInvite = async () => {
    try {
      await Share.share({
        message: `Join me on Cabby! Use my referral code ${REFERRAL_CODE} and we both get 10% off your first ride.`,
      });
    } catch (e) {}
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Promos & Referrals</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Referral Code Card */}
        <View style={styles.referralCard}>
          <Text style={styles.referralCardLabel}>YOUR REFERRAL CODE</Text>
          <TouchableOpacity style={styles.codeBox} onPress={copyCode} activeOpacity={0.7}>
            <Text style={styles.codeText}>{REFERRAL_CODE}</Text>
            <View style={styles.copyIcon}>
              <View style={styles.copyBack} />
              <View style={styles.copyFront} />
            </View>
          </TouchableOpacity>
          <Text style={styles.referralDesc}>
            Share your code with your friends and you both{"\n"}get 10% off when they get their first ride.
          </Text>
        </View>

        {/* Active Promo Code */}
        <Text style={styles.sectionTitle}>Active Promo Code</Text>
        <View style={styles.listCard}>
          <TouchableOpacity style={styles.listItem}>
            <GridIcon />
            <View style={styles.listItemInfo}>
              <Text style={styles.listItemTitle}>FIRST3RIDES</Text>
              <Text style={styles.listItemSub}>Valid till March 21,2026</Text>
            </View>
            <ChevronRight />
          </TouchableOpacity>

          <View style={styles.listDivider} />

          <TouchableOpacity style={styles.listItem}>
            <PlusIcon />
            <Text style={styles.listItemTitle}>Enter Promo Code</Text>
            <ChevronRight />
          </TouchableOpacity>
        </View>

        {/* How it Works */}
        <Text style={styles.sectionTitle}>How it Works</Text>
        <View style={styles.listCard}>
          <TouchableOpacity style={styles.listItem}>
            <WarningIcon />
            <Text style={styles.listItemTitle}>Referral Terms & Conditions</Text>
            <ChevronRight />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Invite Friends Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.inviteBtn} onPress={onInvite} activeOpacity={0.85}>
          <ShareIcon />
          <Text style={styles.inviteBtnText}>Invite Friends</Text>
        </TouchableOpacity>
      </View>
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

  scrollContent: { paddingHorizontal: 20, paddingBottom: 20 },

  // Referral card
  referralCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: "center",
    marginBottom: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  referralCardLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#BDBDBD",
    letterSpacing: 1.2,
    marginBottom: 16,
  },
  codeBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1.5,
    borderColor: "#DCDCDC",
    borderStyle: "dashed",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 16,
    backgroundColor: "#FAFAFA",
  },
  codeText: {
    fontSize: 22,
    fontWeight: "900",
    color: "#555",
    letterSpacing: 1,
  },
  copyIcon: {
    width: 20,
    height: 22,
    position: "relative",
    marginLeft: 4,
  },
  copyBack: {
    position: "absolute",
    width: 14,
    height: 16,
    borderWidth: 1.5,
    borderColor: "#888",
    borderRadius: 3,
    top: 0,
    right: 0,
    backgroundColor: "#fff",
  },
  copyFront: {
    position: "absolute",
    width: 14,
    height: 16,
    borderWidth: 1.5,
    borderColor: "#888",
    borderRadius: 3,
    bottom: 0,
    left: 0,
    backgroundColor: "#FAFAFA",
  },
  referralDesc: {
    fontSize: 13,
    color: "#888",
    textAlign: "center",
    lineHeight: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
    marginBottom: 12,
  },

  listCard: {
    borderRadius: 0,
    marginBottom: 28,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 16,
  },
  listDivider: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginLeft: 48,
  },
  listItemInfo: { flex: 1 },
  listItemTitle: { fontSize: 15, fontWeight: "600", color: "#111", flex: 1 },
  listItemSub: { fontSize: 12, color: "#AAA", marginTop: 2 },

  bottomBar: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 8,
  },
  inviteBtn: {
    backgroundColor: "#1A1A1A",
    borderRadius: 50,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  inviteBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
