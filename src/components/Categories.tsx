import React from 'react';
import { ScrollView, Text, TouchableOpacity, View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Category, CategoriesProps } from '../type/category'; // ✅ import here

const Categories: React.FC<CategoriesProps> = ({ categories, activeCategory, handleChangeCategory }) => {
  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="space-x-4"
        contentContainerStyle={{ paddingHorizontal: 25 }}
      >
        {categories.map((category, index) => {
          const isActive = category.strCategory === activeCategory;

          return (
            <TouchableOpacity
              key={index}
              className="flex items-center space-y-1"
              onPress={() => handleChangeCategory(category.strCategory)}
            >
              <View>
                <Image
                  source={{ uri: category.strCategoryThumb }}
                  style={{ width: hp(6), height: hp(6) }}
                  className="rounded-full"
                />
                <Text
                  className="text-neutral-800"
                  style={{ fontSize: hp(1.6) }}
                >
                  {category.strCategory}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default Categories;

