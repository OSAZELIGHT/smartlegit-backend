import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "../screens/Login";
import Dashboard from "../screens/Dashboard";
import WorkerHome from "../screens/WorkerHome";
import WorkerDetail from "../screens/WorkerDetail";

import { isTokenValid } from "../utils/auth";
import { getUserRole } from "../utils/session";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const init = async () => {
      const valid = await isTokenValid();
      if (valid) {
        setAuthenticated(true);
        const r = await getUserRole();
        setRole(r);
      }
      setLoading(false);
    };
    init();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!authenticated ? (
          <Stack.Screen name="Login" component={Login} />
        ) : role === "admin" ? (
          <>
            <Stack.Screen name="Dashboard" component={Dashboard} />
            <Stack.Screen name="WorkerDetail" component={WorkerDetail} />
          </>
        ) : (
          <Stack.Screen name="WorkerHome" component={WorkerHome} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
