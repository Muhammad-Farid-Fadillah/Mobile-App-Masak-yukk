import { View } from "react-native";

import RecipeCard from "./RecipeCard";

import { RecipeList } from "../data/recipes";

export default function ListBlog() {
  return (
    <View>

      {RecipeList.map((item) => (
        <RecipeCard
          key={item.id}
          title={item.title}
          image={item.image}
        />
      ))}

    </View>
  );
}