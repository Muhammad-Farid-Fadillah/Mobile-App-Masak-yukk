import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../../assets/theme";

export default function CategoryCard({ title }) {
  return (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
  },
  text: {
    fontWeight: "bold",
  },
});