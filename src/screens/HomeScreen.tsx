import axios from "axios";
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Text, TextInput, View } from 'react-native';
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon } from "react-native-heroicons/outline";
import { SafeAreaView } from 'react-native-safe-area-context';

import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import Categories from '../components/Categories';
import { Category } from '../type/category'; // ✅ Import your types

const HomeScreen = () => {
  const [activeCategory, setActiveCategory] = useState<string>("Beef"); // ✅ string, not string[]
  const [categories, setCategories] = useState<Category[]>([]);
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    getCategories();
    getRecipes();
  }, []);

  const handleChangeCategory = (category: string) => { // ✅ type param
    getRecipes(category);
    setActiveCategory(category);
    setMeals([]);
  };

  const getCategories = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );
      if (response && response.data) {
        setCategories(response.data.categories);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getRecipes = async (category = "Beef") => {
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );
      if (response && response.data) {
        setMeals(response.data.meals);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="dark" />
      <SafeAreaView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
          className="space-y-8 pt-14"
        >
          {/* Avatar and icon */}
          <View className="mx-4 flex-row justify-between items-center">
            <AdjustmentsHorizontalIcon size={hp(4)} color={"gray"} />
            <Image
              source={require("../../assets/images/avatar.avif")}
              style={{
                width: hp(5),
                height: hp(5),
                resizeMode: "cover",
              }}
              className="rounded-full"
            />
          </View>

          {/* HeadLines */}
          <View className="mx-4 space-y-6 mb-4">
            <Text style={{ fontSize: hp(3.5) }} className="font-bold text-neutral-800">
              Fast & Delicious
            </Text>
            <Text style={{ fontSize: hp(3.0) }} className="font-bold text-neutral-500">
              Food You <Text className="text-[#f64e32]">Love</Text>
            </Text>
          </View>

          {/* Search Bar */}
          <View className="mx-4 flex-row items-center border rounded-xl border-black p-[6px]">
            <View className="bg-white rounded-full p-2">
              <MagnifyingGlassIcon size={hp(2.5)} color={"gray"} strokeWidth={3} />
            </View>
            <TextInput
              placeholder="Search Your Favorite Food"
              placeholderTextColor={"gray"}
              style={{ fontSize: hp(1.7) }}
              className="flex-1 text-base mb-1 pl-1 tracking-widest"
            />
          </View>

          {/* Categories */}
          <Categories
            categories={categories}
            activeCategory={activeCategory} // ✅ string now
            handleChangeCategory={handleChangeCategory}
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;
