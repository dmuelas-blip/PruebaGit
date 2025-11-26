import { View, Text, StyleSheet } from "react-native";

interface Props {
  label: string;
  color?: string;
}

export default function FeatureCard({ label, color = "#2ecc71" }: Props) {
  return (
    <View style={[styles.card, { backgroundColor: color + "20" }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 15,
    width: 260,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  text: { fontSize: 16, fontWeight: "600" },
});
