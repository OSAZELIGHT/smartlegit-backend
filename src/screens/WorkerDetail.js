import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import {
  getWorker,
  approveWorker,
  suspendWorker,
  activateWorker,
} from "../api/admin";

export default function WorkerDetail({ route, navigation }) {
  const { id } = route.params;
  const [worker, setWorker] = useState(null);

  useEffect(() => {
    loadWorker();
  }, []);

  const loadWorker = async () => {
    const res = await getWorker(id);
    setWorker(res.data);
  };

  const action = async (fn) => {
    await fn;
    loadWorker();
  };

  if (!worker) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Worker Details</Text>

      <Text>Name: {worker.fullName || "N/A"}</Text>
      <Text>Email: {worker.email || "N/A"}</Text>
      <Text>Phone: {worker.phone || "N/A"}</Text>
      <Text>Status: {worker.status}</Text>

      {worker.status === "pending" && (
        <Button title="Approve" onPress={() => action(approveWorker(id))} />
      )}

      {worker.status === "approved" && (
        <Button title="Suspend" color="red" onPress={() => action(suspendWorker(id))} />
      )}

      {worker.status === "suspended" && (
        <Button title="Reactivate" color="green" onPress={() => action(activateWorker(id))} />
      )}

      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
});
