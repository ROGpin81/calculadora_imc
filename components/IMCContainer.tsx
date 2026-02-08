import React from "react";
import { Text, StyleSheet, ScrollView } from "react-native";
import { useIMC } from "../providers/IMCProvider";

import PesoControl from "./PesoControl";
import AlturaControl from "./AlturaControl";
import IMCResult from "./IMCResult";

export default function IMCContainer() {
  const {
    peso,
    altura,
    imc,
    categoria,
    subirPeso,
    bajarPeso,
    subirAltura,
    bajarAltura,
  } = useIMC();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.h1}>Calculadora de IMC</Text>

      <PesoControl peso={peso} onSubir={subirPeso} onBajar={bajarPeso} />
      <AlturaControl altura={altura} onSubir={subirAltura} onBajar={bajarAltura} />

      <IMCResult imc={imc} categoria={categoria} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  h1: { fontSize: 22, fontWeight: "700" },
});
