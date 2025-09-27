import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";

const Profile = () => {
  const [phone, setPhone] = useState("");

  return (
    <View className="bg-primary flex-1">
      <Image source={images.bg} className="absolute w-full z-0" />

      <View className="flex flex-row justify-center items-center mt-20 mb-5 mx-auto">
        <Text className="text-[#f5b83f] font-dana text-xl">فیلیمو</Text>
        <Image source={icons.logo} className="w-12 h-12" />
      </View>

      <View className="mt-10 mx-6">
        <Text className="text-white mb-2 text-lg font-dana text-right">
          شماره موبایل
        </Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          keyboardType="number-pad"
          placeholder="مثلاً 09123456789"
          placeholderTextColor="#aaa"
          className="bg-white/10 text-white rounded-2xl px-4 py-3 font-dana text-center"
        />
      </View>

      {/* دکمه ورود */}
      <TouchableOpacity className="bg-[#f5b83f] rounded-2xl py-3 mt-6 mx-6">
        <Text className="text-center text-black font-dana text-lg">ادامه</Text>
      </TouchableOpacity>

      {/* یا ورود با گوگل */}
      <View className="flex flex-row items-center my-6 mx-6">
        <View className="flex-1 h-[1px] bg-white/30" />
        <Text className="text-white px-3 font-dana">یا</Text>
        <View className="flex-1 h-[1px] bg-white/30" />
      </View>

      <TouchableOpacity className="bg-white rounded-2xl py-3 mx-6 flex flex-row items-center justify-center space-x-2">
        <Text className="text-black font-dana text-lg">ورود با گوگل</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Profile;
