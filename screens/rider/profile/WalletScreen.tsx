import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 48;

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Wallet">;
};

function ChevronRight() {
  return <Text style={{ fontSize: 20, color: "#C7C7CC" }}>›</Text>;
}

// Credit card component matching the Figma design
function CreditCard({
  balance,
  number,
  colors,
}: {
  balance: string;
  number: string;
  colors: string[];
}) {
  return (
    <View style={[cardStyles.card, { backgroundColor: colors[0] }]}>
      {/* Diagonal color stripes */}
      <View style={[cardStyles.stripe1, { backgroundColor: colors[1] }]} />
      <View style={[cardStyles.stripe2, { backgroundColor: colors[2] }]} />

      {/* Balance */}
      <View style={cardStyles.topSection}>
        <Text style={cardStyles.balanceLabel}>Balance</Text>
        <Text style={cardStyles.balanceAmount}>{balance}</Text>
      </View>

      {/* VISA label */}
      <Text style={cardStyles.cardNetwork}>VISA</Text>

      {/* Card number */}
      <Text style={cardStyles.cardNumber}>{number}</Text>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: 200,
    borderRadius: 20,
    padding: 24,
    overflow: "hidden",
    position: "relative",
    justifyContent: "space-between",
  },
  stripe1: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "25%",
    right: 0,
    transform: [{ skewX: "-20deg" }],
    opacity: 0.9,
  },
  stripe2: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "55%",
    right: 0,
    transform: [{ skewX: "-20deg" }],
    opacity: 0.85,
  },
  topSection: { zIndex: 1 },
  balanceLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
  },
  balanceAmount: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  cardNetwork: {
    position: "absolute",
    top: 24,
    right: 24,
    fontSize: 18,
    fontWeight: "800",
    color: "rgba(255,255,255,0.9)",
    fontStyle: "italic",
    letterSpacing: 1,
    zIndex: 1,
  },
  cardNumber: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 4,
    zIndex: 1,
  },
});

const CARDS = [
  {
    id: "1",
    balance: "$3,435.43",
    number: "4514  4518  4514  4518",
    colors: ["#1E2A5E", "#E53935", "#6D1F3A"],
  },
  {
    id: "2",
    balance: "Ksh 12,450",
    number: "5328  ••••  ••••  8888",
    colors: ["#1A237E", "#283593", "#3949AB"],
  },
  {
    id: "3",
    balance: "Ksh 5,200",
    number: "4111  ••••  ••••  4242",
    colors: ["#1B5E20", "#2E7D32", "#388E3C"],
  },
];

// Card icon for payment method rows
function CardRowIcon() {
  return (
    <View style={rowIconStyles.container}>
      <View style={rowIconStyles.card}>
        <View style={rowIconStyles.stripe} />
        <View style={rowIconStyles.chip} />
      </View>
    </View>
  );
}

const rowIconStyles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: 28,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#888",
    overflow: "hidden",
    justifyContent: "space-between",
  },
  stripe: { height: 5, backgroundColor: "#888", marginTop: 2 },
  chip: {
    width: 8,
    height: 6,
    backgroundColor: "#888",
    borderRadius: 2,
    marginLeft: 4,
    marginBottom: 2,
  },
});

const PAYMENT_METHODS = [
  { id: "1", type: "Visa", last4: "4242" },
  { id: "2", type: "MasterCard", last4: "8888" },
];

export default function WalletScreen({ navigation }: Props) {
  const [activeCard, setActiveCard] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wallet & Payments</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cards Carousel */}
        <View style={styles.carouselWrapper}>
          {/* Stacked card shadows behind */}
          <View style={styles.cardShadow3} />
          <View style={styles.cardShadow2} />

          <FlatList
            data={CARDS}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
            snapToInterval={CARD_WIDTH + 16}
            decelerationRate="fast"
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / (CARD_WIDTH + 16)
              );
              setActiveCard(index);
            }}
            renderItem={({ item }) => (
              <View style={{ marginRight: 16 }}>
                <CreditCard
                  balance={item.balance}
                  number={item.number}
                  colors={item.colors}
                />
              </View>
            )}
          />

          {/* Pagination dots */}
          <View style={styles.dotsRow}>
            {CARDS.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === activeCard && styles.dotActive]}
              />
            ))}
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Methods</Text>
          <View style={styles.methodsCard}>
            {PAYMENT_METHODS.map((method, i) => (
              <View key={method.id}>
                <TouchableOpacity style={styles.methodRow}>
                  <CardRowIcon />
                  <View style={styles.methodInfo}>
                    <Text style={styles.methodName}>
                      {method.type}
                      {"   "}
                      <Text style={styles.methodNumber}>****{method.last4}</Text>
                    </Text>
                  </View>
                  <ChevronRight />
                </TouchableOpacity>
                {i < PAYMENT_METHODS.length - 1 && (
                  <View style={styles.methodDivider} />
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Add Payment Method */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.addBtn} activeOpacity={0.85}>
          <Text style={styles.addBtnPlus}>+</Text>
          <Text style={styles.addBtnText}>Add Payment Method</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F2F7" },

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
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  backBtnText: { fontSize: 26, color: "#111", lineHeight: 30, fontWeight: "300" },
  headerTitle: { fontSize: 17, fontWeight: "700", color: "#111" },

  // Carousel
  carouselWrapper: {
    marginTop: 8,
    marginBottom: 32,
    position: "relative",
  },
  cardShadow2: {
    position: "absolute",
    top: 8,
    left: 38,
    right: 38,
    height: 200,
    backgroundColor: "#BFC3D9",
    borderRadius: 20,
    opacity: 0.5,
  },
  cardShadow3: {
    position: "absolute",
    top: 14,
    left: 50,
    right: 50,
    height: 200,
    backgroundColor: "#D0D3E3",
    borderRadius: 20,
    opacity: 0.3,
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 16,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: "#D0D0D0",
  },
  dotActive: {
    backgroundColor: "#1A1A1A",
    width: 18,
  },

  // Payment methods
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
    marginBottom: 12,
  },
  methodsCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
  },
  methodRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  methodDivider: { height: 1, backgroundColor: "#F0F0F0", marginLeft: 68 },
  methodInfo: { flex: 1 },
  methodName: { fontSize: 15, fontWeight: "600", color: "#111" },
  methodNumber: { fontWeight: "400", color: "#888" },

  // Bottom
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 12,
    backgroundColor: "#F2F2F7",
  },
  addBtn: {
    backgroundColor: "#1A1A1A",
    borderRadius: 50,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  addBtnPlus: { color: "#fff", fontSize: 20, fontWeight: "300", lineHeight: 22 },
  addBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
