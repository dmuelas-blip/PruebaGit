import { ScrollView } from "react-native";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Footer from "../components/Footer";

export default function HomeScreen() {
  return (
    <ScrollView>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </ScrollView>
  );
}
