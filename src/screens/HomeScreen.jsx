import {
  View,
  Text,
  StyleSheet,
  Animated,
} from "react-native";

import { useRef, useState } from "react";

import Header from "../components/Header";
import CategoryCard from "../components/CategoryCard";
import ListBlog from "../components/ListBlog";

import { colors } from "../../assets/theme";
import { CategoryList } from "../data/categories";

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState(1);

  const scrollY = useRef(new Animated.Value(0)).current;
  const lastScrollY = useRef(0);
  const headerOffset = useRef(new Animated.Value(0)).current;

  // DETECT SCROLL DIRECTION
  const handleScroll = (event) => {
    const currentY = event.nativeEvent.contentOffset.y;

    const diff = currentY - lastScrollY.current;

    lastScrollY.current = currentY;

    let newOffset = headerOffset._value + diff;

    if (newOffset < 0) newOffset = 0;
    if (newOffset > 120) newOffset = 120;

    headerOffset.setValue(newOffset);
  };

  // ANIMATION VALUE
  const headerTranslate = headerOffset.interpolate({
    inputRange: [0, 120],
    outputRange: [0, -120],
  });

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <Animated.View
        style={[
          styles.header,
          { transform: [{ translateY: headerTranslate }] },
        ]}
      >
        <Header />
      </Animated.View>

      {/* CONTENT */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 140 }}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >

        {/* Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Kategori
          </Text>

          <Animated.ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CategoryList.map((item) => (
              <CategoryCard
                key={item.id}
                item={item}
                selected={selectedCategory}
                onPress={() => setSelectedCategory(item.id)}
              />
            ))}
          </Animated.ScrollView>
        </View>

        {/* Blog */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Resep Populer
          </Text>

          <ListBlog />
        </View>

      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
  },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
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