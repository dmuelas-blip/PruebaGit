import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useGlobalContext } from "../context/GlobalContext";

export default function Navbar() {
  const { language, toggleLanguage } = useGlobalContext();

  return (
    <View style={styles.nav}>
      <View style={styles.brand}>
        <Image
          source={{
            uri: "https://www.shutterstock.com/image-vector/money-logo-design-vector-illustrative-600nw-2034757577.jpg",
          }}
          style={styles.logo}
        />
        <Text style={styles.title}>AhorraMás</Text>
      </View>

      <TouchableOpacity onPress={toggleLanguage} style={styles.langBtn}>
        <Text>{language === "es" ? "EN" : "ES"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 35,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: { width: 40, height: 40, borderRadius: 20 },
  title: { fontSize: 22, fontWeight: "bold", color: "#2ecc71" },
  langBtn: {
    padding: 6,
    borderWidth: 1,
    borderRadius: 6,
  },
});
