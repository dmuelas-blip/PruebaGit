import { View, Text, StyleSheet } from "react-native";
import { useGlobalContext } from "../context/GlobalContext";

export default function Footer() {
  const { language } = useGlobalContext();

  const text = {
    es: "© 2025 AhorraMás. Todos los derechos reservados.",
    en: "© 2025 AhorraMás. All rights reserved.",
  };

  return (
    <View style={styles.footer}>
      <Text style={styles.text}>{text[language]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    padding: 20,
    backgroundColor: "#eee",
    alignItems: "center",
    marginTop: 20,
  },
  text: { color: "#777" },
});
