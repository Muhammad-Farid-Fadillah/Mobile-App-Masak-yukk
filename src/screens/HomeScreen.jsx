import {
  ScrollView,
  View,
  Text,
  StyleSheet,
} from "react-native";

import { useState } from "react";

import Header from "../components/Header";
import CategoryCard from "../components/CategoryCard";
import ListBlog from "../components/ListBlog";

import { colors, fonts } from "../../assets/theme";

import { CategoryList } from "../data/categories";

export default function HomeScreen() {

  const [selectedCategory, setSelectedCategory] =
    useState(1);

  return (
    <ScrollView style={styles.container}>

      <Header />

      {/* Category */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Kategori
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {CategoryList.map((item) => (
            <CategoryCard
              key={item.id}
              item={item}
              selected={selectedCategory}
              onPress={() =>
                setSelectedCategory(item.id)
              }
            />
          ))}
        </ScrollView>
      </View>

      {/* Blog */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Resep Populer
        </Text>

        <ListBlog />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
  },

  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: colors.text,
  },
});