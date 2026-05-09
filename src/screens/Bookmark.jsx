import { View, Text, StyleSheet, Animated } from "react-native";

import { useRef } from "react";

import { colors } from "../../assets/theme";
import Header from "../components/Header";
import ListBlog from "../components/ListBlog";

export default function Bookmark() {
  const lastScrollY = useRef(0);
  const headerOffset = useRef(new Animated.Value(0)).current;

  // DETECT SCROLL (SAMA SEPERTI HOME)
  const handleScroll = (event) => {
    const currentY = event.nativeEvent.contentOffset.y;

    const diff = currentY - lastScrollY.current;

    lastScrollY.current = currentY;

    let newOffset = headerOffset._value + diff;

    if (newOffset < 0) newOffset = 0;
    if (newOffset > 120) newOffset = 120;

    headerOffset.setValue(newOffset);
  };

  // ANIMASI HEADER
  const headerTranslate = headerOffset.interpolate({
    inputRange: [0, 120],
    outputRange: [0, -120],
  });

  return (
    <View style={styles.container}>
      {/* HEADER ANIMATED */}
      <Animated.View
        style={[
          styles.headerWrapper,
          { transform: [{ translateY: headerTranslate }] },
        ]}
      >
        <Header />
      </Animated.View>

      {/* CONTENT */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 160,
          paddingBottom: 20,
        }}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.content}>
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

  headerWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },

  content: {
    paddingHorizontal: 20,
  },
});
