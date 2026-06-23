import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";

export default function RecipeDetail({ route }) {
  const { item } = route.params;
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.category}>
          {item.category}
        </Text>

        <Text style={styles.title}>
          {item.title}
        </Text>

        <Text style={styles.date}>
          {item.createdAt}
        </Text>

        <Text style={styles.section}>
          Deskripsi
        </Text>

        <Text>
          Resep sederhana dan enak untuk keluarga.
        </Text>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.Recipe,
  },

  backBtn: {
    padding: 20,
  },

  image: {
    width: "100%",
    height: 250,
  },

  content: {
    padding: 20,
  },

  category: {
    color: colors.primary,
    fontWeight: "bold",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },

  date: {
    color: colors.gray,
  },

  section: {
    marginTop: 20,
    fontWeight: "bold",
  },
});