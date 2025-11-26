import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useGlobalContext } from "../context/GlobalContext";

export default function Hero() {
  const { language } = useGlobalContext();

  const text = {
    es: {
      title: "Tu app para alcanzar tus metas de ahorro",
      subtitle: "Registra, visualiza y cumple tus objetivos financieros fácilmente.",
      button: "Crea tu meta de ahorro",
    },
    en: {
      title: "Your app to achieve your savings goals",
      subtitle: "Track, visualize, and reach your financial goals easily.",
      button: "Create your saving goal",
    },
  };

  const t = text[language];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t.title}</Text>
      <Text style={styles.subtitle}>{t.subtitle}</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>{t.button}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center", marginTop: 20 },
  title: { fontSize: 20, fontWeight: "bold", color: "#2ecc71", textAlign: "center" },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginVertical: 10,
  },
  button: {
    backgroundColor: "#27ae60",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
