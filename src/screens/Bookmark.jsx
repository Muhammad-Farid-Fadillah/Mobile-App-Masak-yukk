import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import { colors } from "../../assets/theme";
import Header from "../components/Header";
import ListBlog from "../components/ListBlog";

export default function Bookmark() {
  return (
  <>
    <Header />
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Bookmark Recipe
        </Text>
      </View>
      <ScrollView>
        <View style={styles.content}>
          <ListBlog />
        </View>
      </ScrollView>
    </View>
  </>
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

  content: {
    paddingHorizontal: 20,
  },
});