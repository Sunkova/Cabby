import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "EditInfo">;
};

function PencilIcon() {
  return (
    <View style={pencilStyles.container}>
      <View style={pencilStyles.body} />
      <View style={pencilStyles.tip} />
    </View>
  );
}

const pencilStyles = StyleSheet.create({
  container: { width: 20, height: 20, alignItems: "center", justifyContent: "center" },
  body: {
    width: 3,
    height: 14,
    backgroundColor: "#BDBDBD",
    borderRadius: 1.5,
    transform: [{ rotate: "45deg" }],
    position: "absolute",
  },
  tip: {
    width: 3,
    height: 3,
    backgroundColor: "#BDBDBD",
    borderRadius: 1,
    position: "absolute",
    bottom: 2,
    right: 2,
  },
});

function CameraIcon() {
  return (
    <View style={cameraStyles.container}>
      <View style={cameraStyles.body}>
        <View style={cameraStyles.lens} />
      </View>
    </View>
  );
}

const cameraStyles = StyleSheet.create({
  container: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#1A1A1A",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    width: 16,
    height: 12,
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#fff",
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  lens: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#fff",
  },
});

export default function EditInformationScreen({ navigation }: Props) {
  const [name, setName] = useState("Alya Robert");
  const [email, setEmail] = useState("alya.robert@gmai.com");
  const [password, setPassword] = useState("***********");

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Personal Information</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Avatar Card */}
          <View style={styles.avatarCard}>
            <View style={styles.avatarWrapper}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200" }}
                style={styles.avatar}
              />
              <TouchableOpacity style={styles.cameraBadge}>
                <CameraIcon />
              </TouchableOpacity>
            </View>
            <Text style={styles.avatarName}>Alya</Text>
          </View>

          {/* Fields Card */}
          <View style={styles.fieldsCard}>
            {/* Full Name */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Full Name</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                />
                <PencilIcon />
              </View>
            </View>

            {/* Email */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Email</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <PencilIcon />
              </View>
            </View>

            {/* Password */}
            <View style={[styles.fieldGroup, { marginBottom: 0 }]}>
              <Text style={styles.fieldLabel}>Password</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
                <PencilIcon />
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Update Button */}
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.updateBtn} activeOpacity={0.85}>
            <Text style={styles.updateBtnText}>Update Changes</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F2F7" },

  // Header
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

  // Avatar card
  avatarCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
    paddingVertical: 28,
    alignItems: "center",
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: 14,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  cameraBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
  },
  avatarName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111",
  },

  // Fields card
  fieldsCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 24,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  fieldGroup: {
    marginBottom: 8,
    paddingTop: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E8E8E8",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#111",
    padding: 0,
  },

  // Bottom
  bottomBar: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 8,
  },
  updateBtn: {
    backgroundColor: "#1A1A1A",
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: "center",
  },
  updateBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
