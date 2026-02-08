import React from "react";
import { View, Text, StyleSheet } from "react-native";
import type { CategoriaIMC } from "../models/imc";

type Props = {
  imc: number;
  categoria: CategoriaIMC;
};

export default function IMCResult({ imc, categoria }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Resultado</Text>
      <Text style={styles.valor}>IMC: {imc.toFixed(2)}</Text>
      <Text style={styles.valor}>Categoría: {categoria}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderWidth: 1, borderRadius: 10, gap: 6 },
  titulo: { fontSize: 16, fontWeight: "600" },
  valor: { fontSize: 16 },
});
