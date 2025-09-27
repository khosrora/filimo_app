import MovieCard from "@/components/MovieCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies, urlSearchMoviesSpecial } from "@/services/api";
import useFetch from "@/services/useFetch";
import { MovieItem } from "@/types/movie";
import React from "react";
import { FlatList, Image, Text, View } from "react-native";

const saved = () => {
  const {
    data: movies,
    error,
    loading,
  } = useFetch(() => fetchMovies({ url: urlSearchMoviesSpecial }));

  return (
    <View className="bg-primary flex-1">
      <Image source={images.bg} className="absolute w-full z-0" />

      <View className="flex flex-row justify-center items-center mt-20 mb-5 mx-auto">
        <Text className="text-[#f5b83f] font-dana text-xl">فیلیمو</Text>
        <Image source={icons.logo} className="w-12 h-12" />
      </View>
      <Text className="text-lg  text-white font-bold mt-5 mb-3 text-right font-dana">
        مورد علاقه ها
      </Text>

      <FlatList
         data={movies?.slice(0, 2) || []}
        renderItem={({ item }: { item: MovieItem }) => (
          <MovieCard item={item} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 20,
          paddingRight: 5,
          paddingBottom: 10,
        }}
        className="mt-2 pb-32"
        scrollEnabled={false}
      />
    </View>
  );
};

export default saved;
