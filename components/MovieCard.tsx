import { icons } from "@/constants/icons";
import { MovieItem } from "@/types/movie";
import { Link } from "expo-router";
import React from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";

const screenWidth = Dimensions.get("window").width;
const CARD_MARGIN = 20; // same as your gap
const CARD_WIDTH = (screenWidth - CARD_MARGIN * 2) / 2; // adjust padding

function MovieCard({ item }: { item: MovieItem }) {
  return (
    <Link href={`/movie/${item.attributes.uid}`} asChild>
      <TouchableOpacity
        style={{ width: CARD_WIDTH }}
        className="w-full rounded-lg"
      >
        <Image
          source={{
            uri: item.attributes.pic.movie_img_s,
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="contain"
        />
        <Text className="text-sm font-bold text-white text-center mt-2 font-dana">
          {item.attributes.movie_title}
        </Text>
        <View className="flex-row items-center justify-center gap-x-1 mt-2">
          <Image source={icons.star} className="size-4" />
          <Text className="text-xs text-white font-bold uppercase">
            IMDB :{" "}
          </Text>
          <Text className="text-xs text-white font-bold uppercase font-dana">
            {" "}
            {item.attributes.imdb_rate}
          </Text>
        </View>
        <View className="flex-row items-center justify-center gap-x-1 mt-2">
          <Text className="text-xs text-white font-bold uppercase font-dana">
            : سال ساخت{" "}
          </Text>
          <Text className="text-xs text-white font-bold uppercase font-dana">
            {item.attributes.pro_year}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

export default MovieCard;
