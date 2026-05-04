import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export default function RecipeCard({
  title,
  image,
}) {
  return (
    <View style={styles.card}>

      <Image
        source={{ uri: image }}
        style={styles.image}
      />

      <Text style={styles.title}>
        {title}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 180,
  },

  title: {
    padding: 15,
    fontSize: 16,
    fontWeight: "bold",
  },
});