import { ScrollView, View, Text, StyleSheet } from "react-native";
import Header from "../components/Header";
import CategoryCard from "../components/CategoryCard";
import RecipeCard from "../components/RecipeCard";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      <Header />

      {/* Kategori */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kategori</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <CategoryCard title="Ayam" />
          <CategoryCard title="Seafood" />
          <CategoryCard title="Dessert" />
          <CategoryCard title="Minuman" />
        </ScrollView>
      </View>

      {/* Resep */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resep Populer</Text>

        <RecipeCard
          title="Nasi Goreng Spesial"
          image=""
        />

        <RecipeCard
          title="Ayam Bakar Madu"
          image=""
        />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
});