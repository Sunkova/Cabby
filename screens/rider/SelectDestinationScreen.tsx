import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    "SelectDestination"
  >;
};

const recentAddresses = [
  {
    id: "1",
    name: "Recent adress, name of the street or building",
    detail: "Street name, number xx, State, etc",
    distance: "34km",
  },
  {
    id: "2",
    name: "Recent adress, name of the street or building",
    detail: "Street name, number xx, State, etc",
    distance: "34km",
  },
  {
    id: "3",
    name: "Recent adress, name of the street or building",
    detail: "Street name, number xx, State, etc",
    distance: "34km",
  },
  {
    id: "4",
    name: "Recent adress, name of the street or building",
    detail: "Street name, number xx, State, etc",
    distance: "34km",
  },
];

type Tab = "Recent" | "Suggested" | "Saved";

function ClockIcon() {
  return (
    <View style={clockStyles.container}>
      <View style={clockStyles.circle} />
      <View style={clockStyles.hourHand} />
      <View style={clockStyles.minuteHand} />
    </View>
  );
}

const clockStyles = StyleSheet.create({
  container: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#222",
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#fff",
    position: "absolute",
  },
  hourHand: {
    position: "absolute",
    width: 1.5,
    height: 7,
    backgroundColor: "#fff",
    bottom: "50%",
    left: "50%",
    marginLeft: -0.75,
    borderRadius: 1,
  },
  minuteHand: {
    position: "absolute",
    width: 1.5,
    height: 5,
    backgroundColor: "#fff",
    top: "50%",
    left: "50%",
    marginLeft: -0.75,
    transformOrigin: "top",
    transform: [{ rotate: "60deg" }],
    borderRadius: 1,
  },
});

export default function SelectDestinationScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Recent");
  const [destination, setDestination] = useState("Westlands, Nairobi, 30233");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Location Inputs */}
      <View style={styles.inputsSection}>
        <View style={styles.inputRow}>
          {/* Dot indicator */}
          <View style={styles.dotIndicator}>
            <View style={styles.dotTop} />
            <View style={styles.dotDash} />
            <View style={styles.dotDash} />
            <View style={styles.dotDash} />
            <View style={styles.dotBottom} />
          </View>

          {/* Inputs */}
          <View style={styles.inputsStack}>
            <View style={styles.inputContainer}>
              <View style={styles.gpsIcon}>
                <View style={styles.gpsOuter} />
                <View style={styles.gpsDot} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Current location"
                placeholderTextColor="#BDBDBD"
                editable={false}
              />
            </View>

            <View style={[styles.inputContainer, styles.inputContainerActive]}>
              <View style={styles.pinMarker}>
                <View style={styles.pinHead} />
                <View style={styles.pinTip} />
              </View>
              <TextInput
                style={[styles.input, styles.inputActive]}
                value={destination}
                onChangeText={setDestination}
                placeholderTextColor="#111"
                autoFocus
                onSubmitEditing={() => navigation.navigate("ChooseRide")}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsRow}>
        {(["Recent", "Suggested", "Saved"] as Tab[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.tabTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Addresses List */}
      <FlatList
        data={recentAddresses}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.addressItem}
            onPress={() => navigation.navigate("ChooseRide")}
            activeOpacity={0.7}
          >
            <ClockIcon />
            <View style={styles.addressText}>
              <Text style={styles.addressName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.addressDetail} numberOfLines={1}>
                {item.distance} · {item.detail}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  inputsSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  dotIndicator: {
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 16,
    gap: 3,
    width: 10,
    alignSelf: "stretch",
    justifyContent: "center",
  },
  dotTop: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#888",
    backgroundColor: "transparent",
  },
  dotDash: {
    width: 2,
    height: 5,
    backgroundColor: "#CCC",
    borderRadius: 1,
  },
  dotBottom: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#222",
  },
  inputsStack: {
    flex: 1,
    gap: 10,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  inputContainerActive: {
    backgroundColor: "#fff",
    borderColor: "#111",
  },
  gpsIcon: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  gpsOuter: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#888",
    position: "absolute",
  },
  gpsDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "#888",
  },
  pinMarker: {
    width: 20,
    height: 20,
    alignItems: "center",
  },
  pinHead: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#111",
    position: "absolute",
    top: 0,
  },
  pinTip: {
    width: 3,
    height: 8,
    backgroundColor: "#111",
    position: "absolute",
    bottom: 0,
    borderRadius: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#BDBDBD",
    padding: 0,
  },
  inputActive: {
    color: "#111",
    fontWeight: "500",
  },
  tabsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 10,
  },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 50,
    backgroundColor: "#F5F5F5",
  },
  tabActive: {
    backgroundColor: "#111",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#555",
  },
  tabTextActive: {
    color: "#fff",
  },
  separator: {
    height: 1,
    backgroundColor: "#F5F5F5",
    marginLeft: 70,
  },
  addressItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 14,
  },
  addressText: {
    flex: 1,
  },
  addressName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111",
    marginBottom: 3,
  },
  addressDetail: {
    fontSize: 13,
    color: "#999",
  },
});
