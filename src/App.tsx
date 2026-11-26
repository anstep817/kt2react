import { useXo } from "@/context";
import { GameScreen, ResultsScreen, SettingsScreen, SplashScreen } from "@/screens";

export default function App() {
  const { screen } = useXo();

  switch (screen) {
    case "settings":
      return <SettingsScreen />;
    case "game":
      return <GameScreen />;
    case "results":
      return <ResultsScreen />;
    default:
      return <SplashScreen />;
  }
}
