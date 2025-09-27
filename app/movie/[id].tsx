import { icons } from "@/constants/icons";
import { fetchWithID, urlMovieWithId } from "@/services/api";
import useFetch from "@/services/useFetch";
import { MovieAttributes } from "@/types/singleMovie";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const MovieDetails = () => {
  const { id } = useLocalSearchParams();

  const { data, error, loading } = useFetch(() =>
    fetchWithID({ url: urlMovieWithId, id: id as string })
  );

  const item: MovieAttributes = data;
  if (!data)
    return (
      <View className="flex-1 bg-primary flex justify-center items-center">
        <ActivityIndicator
          size="large"
          color="#f5b83f"
          className="mt-10 self-center"
        />
      </View>
    );
  const releaseDay = item.General.summary_movie_details.find(
    (s) => s.label === "روز پخش"
  );
  return (
    <View className="flex-1 bg-primary">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <ImageBackground
          source={{ uri: item.General.thumbnails.movie_img_b }}
          className="w-full h-[550px]"
          resizeMode="cover"
        >
          <View className="p-4 flex-1 absolute bottom-0 min-h-40 left-0 right-0 bg-black/70">
            <Text className="text-white font-dana font-bold text-2xl text-center mb-4">
              {item.General.title_fa}
            </Text>
            {!!releaseDay && (
              <Text className="text-white font-dana font-bold text-xs text-center mb-4">
                {releaseDay?.items[0].text}
              </Text>
            )}
            <TouchableOpacity className="bg-white py-4 rounded-xl flex flex-row justify-center items-center mt-6">
              <Text className="text-center font-dana"> تماشای فیلم </Text>
              <Image source={icons.logo} className="w-6 h-6" />
            </TouchableOpacity>
          </View>
        </ImageBackground>

        <View className="px-4">
          <View className="my-4">
            <Text className="text-right font-dana text-white">
              {item.General.movie_detail}
            </Text>
          </View>

          <View className="flex flex-row justify-end my-4">
            {item.General.categories.map((category) => (
              <TouchableOpacity
                key={category.link_key}
                className="bg-slate-800 rounded-xl p-4 flex-row justify-between items-center ml-2"
              >
                <Text className="text-white font-bold text-xs font-dana">
                  {category.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text className="text-white font-bold text-base font-dana text-right my-4">
            توضیحات :
          </Text>
          <Text className="text-white font-bold text-base font-dana text-right">
            {item.General.descr}
          </Text>
        </View>
        <TouchableOpacity className="bg-black/50 absolute p-4 right-8 top-12 rounded-lg">
          <Image source={icons.save} tintColor="#ffff" className="size-5" />
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-black/50 absolute p-4 left-8 top-12 rounded-lg"
          onPress={() => router.back()}
        >
          <Image
            source={icons.arrow}
            tintColor="#ffff"
            className="size-5 rotate-180"
          />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default MovieDetails;

const styles = StyleSheet.create({});
