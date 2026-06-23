import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

import { colors } from "../../assets/theme";

export default function CategoryCard({
  item,
  selected,
  onPress,
}) {

  const active = item?.id === selected;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        active && styles.activeCard,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          active && styles.activeText,
        ]}
      >
        {item?.categoryName}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    marginRight: 10,
  },

  activeCard: {
    backgroundColor: colors.primary,
  },

  text: {
    color: "#333",
    fontWeight: "bold",
  },

  activeText: {
    color: "white",
  },
});