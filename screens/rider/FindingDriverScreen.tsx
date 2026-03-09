import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "FindingDriver">;
};

function PulseRings() {
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const ring3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createPulse = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 2000,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      );

    const a1 = createPulse(ring1, 0);
    const a2 = createPulse(ring2, 600);
    const a3 = createPulse(ring3, 1200);

    a1.start();
    a2.start();
    a3.start();

    return () => {
      a1.stop();
      a2.stop();
      a3.stop();
    };
  }, []);

  const makeRingStyle = (anim: Animated.Value) => ({
    opacity: anim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.5, 0.25, 0],
    }),
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.3, 1.4],
        }),
      },
    ],
  });

  return (
    <View style={pulseStyles.container}>
      {/* Static base ring */}
      <View style={pulseStyles.baseRing3} />
      <View style={pulseStyles.baseRing2} />
      <View style={pulseStyles.baseRing1} />

      {/* Animated rings */}
      <Animated.View
        style={[
          pulseStyles.animRing,
          pulseStyles.animRingLarge,
          makeRingStyle(ring3),
        ]}
      />
      <Animated.View
        style={[
          pulseStyles.animRing,
          pulseStyles.animRingMed,
          makeRingStyle(ring2),
        ]}
      />
      <Animated.View
        style={[
          pulseStyles.animRing,
          pulseStyles.animRingSmall,
          makeRingStyle(ring1),
        ]}
      />

      {/* Center pin */}
      <View style={pulseStyles.centerDark}>
        <View style={pulseStyles.pinContainer}>
          <View style={pulseStyles.pinDot} />
          <View style={pulseStyles.pinStem} />
        </View>
      </View>
    </View>
  );
}

const pulseStyles = StyleSheet.create({
  container: {
    width: 260,
    height: 260,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  baseRing3: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#5A5A5A",
    opacity: 0.3,
  },
  baseRing2: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#5A5A5A",
    opacity: 0.4,
  },
  baseRing1: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#5A5A5A",
    opacity: 0.5,
  },
  animRing: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "#8A8A8A",
  },
  animRingLarge: { width: 260, height: 260 },
  animRingMed: { width: 200, height: 200 },
  animRingSmall: { width: 140, height: 140 },
  centerDark: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#3A3A3A",
    alignItems: "center",
    justifyContent: "center",
  },
  pinContainer: {
    alignItems: "center",
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  pinStem: {
    width: 3,
    height: 8,
    backgroundColor: "#fff",
    marginTop: -2,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
});

export default function FindingDriverScreen({ navigation }: Props) {
  useEffect(() => {
    // Auto-navigate to DriverArriving after 3 seconds (simulating driver found)
    const timer = setTimeout(() => {
      navigation.navigate("DriverArriving");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <PulseRings />
        <Text style={styles.findingText}>Finding you a nearby driver...</Text>
      </View>

      {/* Cancel button */}
      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => navigation.navigate("Home")}
        activeOpacity={0.8}
      >
        <Text style={styles.cancelX}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3A3A3A",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
    gap: 40,
  },
  findingText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "400",
    letterSpacing: 0.2,
  },
  cancelBtn: {
    position: "absolute",
    bottom: 60,
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelX: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "300",
  },
});
