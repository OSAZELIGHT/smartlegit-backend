import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { logout } from "../utils/auth";

export default function WorkerHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SmartLegit Worker</Text>
      <Text style={styles.subtitle}>Welcome to your workspace</Text>

      <Button title="Logout" color="#c62828" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 26, fontWeight: "bold" },
  subtitle: { marginBottom: 20, color: "#555" },
});
