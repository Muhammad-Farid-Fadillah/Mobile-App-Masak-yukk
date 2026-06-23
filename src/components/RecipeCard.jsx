import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { colors, fonts } from "../../assets/theme";

export default function RecipeCard({ item }) {

  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate("RecipeDetail", { item })
      }
    >
      <Image
        source={{ uri: item?.image }}
        style={styles.image}
      />

      <Text style={styles.title}>
        {item?.title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 15,
    borderWidth: 0.5,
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