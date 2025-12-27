import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, StyleSheet, ActivityIndicator } from "react-native";
import {
  getWorkers,
  approveWorker,
  suspendWorker,
  activateWorker,
} from "../api/admin";
import { logout } from "../utils/auth";

export default function Dashboard() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadWorkers = async () => {
    try {
      const res = await getWorkers();
      setWorkers(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkers();
  }, []);

  const action = async (fn) => {
    setLoading(true);
    await fn;
    loadWorkers();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading workers...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>

      <FlatList
        data={workers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.fullName || "Unnamed Worker"}</Text>
            <Text>Status: {item.status}</Text>

            {item.status === "pending" && (
              <Button title="Approve" onPress={() => action(approveWorker(item.id))} />
            )}

            {item.status === "approved" && (
              <Button title="Suspend" color="#c62828" onPress={() => action(suspendWorker(item.id))} />
            )}

            {item.status === "suspended" && (
              <Button title="Reactivate" color="#2e7d32" onPress={() => action(activateWorker(item.id))} />
            )}
          </View>
        )}
      />

      <Button title="Logout" color="#000" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  card: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    backgroundColor: "#fafafa",
  },
  name: { fontWeight: "bold", fontSize: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
