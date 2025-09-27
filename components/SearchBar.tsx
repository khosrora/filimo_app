import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

interface Props {
  placeHolder: string;
  onPress?: () => void;
  value?: string;
  onChangeText?: (text: string) => void;
}

const SearchBar = ({ placeHolder, onPress, value, onChangeText }: Props) => {
  
  return (
    <View className="flex flex-row justify-end items-center bg-dark-200 rounded-full px-5 py-4">
      <TextInput
        onPress={onPress}
        placeholder={placeHolder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#f5b83f"
        className="flex-1 mr-2 text-white text-right font-dana"
      />
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#f5b83f"
      />
    </View>
  );
};

export default SearchBar;
