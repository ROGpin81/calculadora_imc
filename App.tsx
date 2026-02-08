import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import IMCProvider from "./providers/IMCProvider";
import IMCContainer from "./components/IMCContainer";

export default function App() {
  return (
    <SafeAreaProvider>
      <IMCProvider>
        <SafeAreaView style={styles.container}>
          <IMCContainer />
        </SafeAreaView>
      </IMCProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
