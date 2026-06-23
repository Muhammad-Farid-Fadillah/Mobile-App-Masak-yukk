import { StatusBar } from 'expo-status-bar';
import Profile from "./src/screens/Profile";

export default function App() {
  return (
    <>
      <Profile />
      <StatusBar style="auto" />
    </>
  );
}