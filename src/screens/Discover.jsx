import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
} from "react-native";

import { colors } from "../../assets/theme";
import Header from "../components/Header";
import ListBlog from "../components/ListBlog";

export default function Discover() {
  return (
    <View style={styles.container}>
      <Header />

      {/* Header */}
      <View style={styles.header}>
          <Text style={styles.title}>
              Discover Recipes
          </Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
          <TextInput
              placeholder="Cari resep..."
              style={styles.searchInput} />
      </View>

      {/* Trending */}
      <View style={styles.section}>
          <Text style={styles.sectionTitle}>
              Trending Recipe
          </Text>
      </View>

      {/* Recipe List */}
      <ScrollView>
          <View style={styles.listContainer}>
              <ListBlog />
          </View>
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
  },

  header: {
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.text,
  },

  searchContainer: {
    paddingHorizontal: 20,
    
  },

  searchInput: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    borderWidth: 0.5,
  },

  section: {
    padding: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  listContainer: {
    paddingHorizontal: 20,
  },
});