import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

type Props = {
  altura: number;
  onSubir: () => void;
  onBajar: () => void;
};

export default function AlturaControl({ altura, onSubir, onBajar }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Altura (m)</Text>
      <Text style={styles.valor}>{altura.toFixed(2)} m</Text>

      <View style={styles.fila}>
        <Button title="- 1 cm" onPress={onBajar} />
        <Button title="+ 1 cm" onPress={onSubir} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderWidth: 1, borderRadius: 10, gap: 8 },
  titulo: { fontSize: 16, fontWeight: "600" },
  valor: { fontSize: 18 },
  fila: { flexDirection: "row", justifyContent: "space-between" },
});
