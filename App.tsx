import { GlobalProvider } from "./src/context/GlobalContext";
import HomeScreen from "./src/screens/HomeScreen";

export default function App() {
  return (
    <GlobalProvider>
      <HomeScreen />
    </GlobalProvider>
  );
}
