import { View, Text, StyleSheet } from "react-native";
import { colors } from "../../assets/theme";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Masak yukkk </Text>
      <Text style={styles.subtitle}>Mau Masak Jadi Lebih Mudah</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
    backgroundColor: colors.primary,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  subtitle: {
    color: "white",
    marginTop: 4,
  },
});