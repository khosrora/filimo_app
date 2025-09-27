import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import {
  fetchMovies,
  urlSearchMoviesLatest,
  urlSearchMoviesSpecial,
} from "@/services/api";
import useFetch from "@/services/useFetch";
import { MovieItem } from "@/types/movie";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const CARD_MARGIN = 10;
const VISIBLE_CARDS = 2.5; // number of cards to show
const CARD_WIDTH = screenWidth / VISIBLE_CARDS - CARD_MARGIN;

export default function Index() {
  const router = useRouter();

  const {
    data: movies,
    error,
    loading,
  } = useFetch(() => fetchMovies({ url: urlSearchMoviesSpecial }));

  const {
    data: moviesFree,
    error: errorMoviesFree,
    loading: loadingMoviesFree,
  } = useFetch(() => fetchMovies({ url: urlSearchMoviesLatest }));

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <View className="flex flex-row justify-center items-center mt-20 mb-5 mx-auto">
          <Text className="text-[#f5b83f] font-dana"> فیلیمو </Text>
          <Image source={icons.logo} className="w-12 h-12" />
        </View>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#f5b83f"
            className="mt-10 self-center"
          />
        ) : error ? (
          <Text> Error : {error?.message} </Text>
        ) : (
          <View className="flex-1 mt-5">
            <SearchBar
              onPress={() => router.push("/search")}
              placeHolder={"جستوجو"}
            />

            <>
              <Text className="text-lg  text-white font-bold mt-5 mb-3 text-right font-dana">
                تازه‌ها
              </Text>

              <FlatList
                data={moviesFree}
                renderItem={({ item }: { item: MovieItem }) => (
                  <View style={{ width: CARD_WIDTH, marginRight: CARD_MARGIN }}>
                    <MovieCard item={item} />
                  </View>
                )}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={CARD_WIDTH + CARD_MARGIN} // snap to card width
                decelerationRate="fast" // smooth snapping
                contentContainerStyle={{ paddingHorizontal: CARD_MARGIN }}
                inverted={true}
              />
            </>
            <>
              <Text className="text-lg  text-white font-bold mt-5 mb-3 text-right font-dana">
                ویژه ها
              </Text>

              <FlatList
                data={movies}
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
            </>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
