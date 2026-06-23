import { View, Text, StyleSheet, Image } from "react-native";
import { colors } from "../../assets/theme";

export default function Header() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Masak yukkk</Text>
        <Text style={styles.subtitle}>Mau Masak Jadi Lebih Mudah</Text>
      </View>
      {/* LOGO */}
      <Image
        source={require("../../assets/Logo/Logo1.png")}
        style={styles.logo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: colors.primary,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },

  subtitle: {
    color: "white",
    marginTop: 4,
  },

  logo: {
    width: 80,
    height: 80,
  },
});
