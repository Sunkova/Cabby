import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PaymentScreen() {
  const [selectedTip, setSelectedTip] = useState(20);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Payment</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.carDisplay}>
          <Image
            source={require("../../assets/icons/luxury.png")}
            style={styles.carImg}
            resizeMode="contain"
          />
        </View>

        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>TRIP TOTAL</Text>
          <Text style={styles.totalValue}>KSH 800</Text>
          <Text style={styles.tollText}>Final Fare including tolls</Text>
        </View>

        <Text style={styles.sectionTitle}>ADD TIP?</Text>
        <View style={styles.tipRow}>
          {[10, 15, 20].map((tip) => (
            <TouchableOpacity
              key={tip}
              style={[styles.tipBox, selectedTip === tip && styles.activeTip]}
              onPress={() => setSelectedTip(tip)}
            >
              <Text
                style={[
                  styles.tipPercent,
                  selectedTip === tip && styles.activeText,
                ]}
              >
                {tip}%
              </Text>
              <Text
                style={[
                  styles.tipAmount,
                  selectedTip === tip && styles.activeText,
                ]}
              >
                Ksh {tip === 10 ? 80 : tip === 15 ? 120 : 160}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>PAYMENT DETAIL</Text>
        <View style={styles.detailCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Taxes & Surcharges</Text>
            <Text style={styles.detailPrice}>Ksh 40</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Base Fare</Text>
            <Text style={styles.detailPrice}>Ksh 720</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Booking Fee</Text>
            <Text style={styles.detailPrice}>Ksh 40</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Additional Tip</Text>
            <Text style={styles.detailPrice}>Ksh 160</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>PAYMENT METHOD</Text>
        <TouchableOpacity style={styles.methodBtn}>
          <View style={styles.applePayBadge}>
            <Text style={styles.appleText}>Pay</Text>
          </View>
          <Text style={styles.methodLabel}>Apple Pay</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity style={styles.payBtn}>
        <Text style={styles.payBtnText}>Confirm & Pay Ksh 960</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20 },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    marginVertical: 15,
  },
  carDisplay: { height: 120, alignItems: "center", marginBottom: 10 },
  carImg: { width: "70%", height: "100%" },
  totalSection: { alignItems: "center", marginBottom: 30 },
  totalLabel: { fontSize: 12, color: "#888", fontWeight: "700" },
  totalValue: {
    fontSize: 36,
    fontWeight: "900",
    color: "#000",
    marginVertical: 5,
  },
  tollText: { fontSize: 14, color: "#888" },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#000",
    marginBottom: 12,
    marginTop: 10,
  },
  tipRow: { flexDirection: "row", gap: 12, marginBottom: 25 },
  tipBox: {
    flex: 1,
    height: 70,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EEE",
    justifyContent: "center",
    alignItems: "center",
  },
  activeTip: { backgroundColor: "#1A1A1A", borderColor: "#1A1A1A" },
  tipPercent: { fontSize: 16, fontWeight: "800", color: "#000" },
  tipAmount: { fontSize: 12, color: "#888", marginTop: 2 },
  activeText: { color: "#fff" },
  detailCard: {
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 16,
    padding: 16,
    marginBottom: 25,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  detailLabel: { color: "#AAA", fontSize: 14 },
  detailPrice: { fontWeight: "700", color: "#000" },
  methodBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 16,
    padding: 16,
    height: 60,
  },
  applePayBadge: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 15,
  },
  appleText: { fontSize: 16, fontWeight: "700" },
  methodLabel: { flex: 1, color: "#888", fontSize: 15 },
  chevron: { fontSize: 24, color: "#888" },
  payBtn: {
    backgroundColor: "#1A1A1A",
    height: 65,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 15,
  },
  payBtnText: { color: "#fff", fontSize: 18, fontWeight: "800" },
});
