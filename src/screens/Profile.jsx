import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { colors , fonts} from "../../assets/theme";

import ListBlog from "../components/ListBlog";

export default function Profile() {
  return (
    <ScrollView style={styles.container}>

      {/* Profile Header */}
      <View style={styles.profileContainer}>

        <Image
          source={require("../../assets/Profile/a.png")}
          style={styles.profileImage}
        />

        <Text style={styles.name}>
          Farid Ganteng
        </Text>

        <Text style={styles.email}>
          AbhiGanteng123@gmail.com
        </Text>

        {/* Statistik */}
        <View style={styles.statsContainer}>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              12
            </Text>

            <Text style={styles.statLabel}>
              Recipes
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              120
            </Text>

            <Text style={styles.statLabel}>
              Followers
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              80
            </Text>

            <Text style={styles.statLabel}>
              Following
            </Text>
          </View>

        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>
            Edit Profile
          </Text>
        </TouchableOpacity>

      </View>

      {/* Recipe */}
      <View style={styles.recipeContainer}>
        <Text style={styles.recipeTitle}>
          My Recipes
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
    paddingTop: 40,
  },

  profileContainer: {
    alignItems: "center",
    padding: 20,
  },

  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 80,
    borderWidth: 1,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 15,
  },

  email: {
    color: colors.gray,
    marginTop: 5,
  },

  statsContainer: {
    flexDirection: "row",
    marginTop: 25,
    gap: 30,
  },

  statBox: {
    alignItems: "center",
  },

  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
  },

  statLabel: {
    color: colors.gray,
  },

  button: {
    marginTop: 20,
    backgroundColor: colors.primary,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 15,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  recipeContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  recipeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
});