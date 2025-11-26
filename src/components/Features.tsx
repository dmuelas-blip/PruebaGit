import { View, Text, StyleSheet } from "react-native";
import { useGlobalContext } from "../context/GlobalContext";
import FeatureCard from "./FeatureCard";

export default function Features() {
  const { language } = useGlobalContext();

  const text = {
    es: {
      title: "Características principales",
      items: [
        { label: "Crea metas de ahorro personalizadas", color: "#e74c3c" },
        { label: "Registra tus aportes fácilmente", color: "#3498db" },
        { label: "Visualiza tu progreso en gráficos", color: "#2ecc71" },
      ],
    },
    en: {
      title: "Main Features",
      items: [
        { label: "Create personalized saving goals", color: "#e74c3c" },
        { label: "Easily record your deposits", color: "#3498db" },
        { label: "View your progress with charts", color: "#2ecc71" },
      ],
    },
  };

  const t = text[language];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t.title}</Text>

      {t.items.map((item, i) => (
        <FeatureCard key={i} label={item.label} color={item.color} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2ecc71",
    marginBottom: 20,
  },
});
