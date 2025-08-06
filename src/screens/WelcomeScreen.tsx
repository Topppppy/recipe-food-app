import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import LottieView from 'lottie-react-native';
import React, { useRef } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { RootStackParamList } from '../navigation/index';

const Stack = createNativeStackNavigator<RootStackParamList>();


type WelcomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;


import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp
} from "react-native-responsive-screen";
import { SafeAreaView } from 'react-native-safe-area-context';




const WelcomeScreen = () => {
  const navigation = useNavigation<WelcomeScreenNavigationProp>();
  const animation = useRef(null);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f64e32" }}>
      {/* Background Image */}
      <Image
        source={require("../../assets/images/backgound.jpg")}
        style={{
          position: "absolute",
          width: wp(100),
          height: hp(100),
          resizeMode: "cover",
        }}
      />

      <StatusBar style="light" />

      {/* ---------- Centered content block ---------- */}
      {/* Use one container that centers its children both vertically & horizontally */}
      <View
        style={{
          flex: 1,
          justifyContent: "center", // center vertically
          alignItems: "center", // center horizontally
          paddingHorizontal: wp(5),
        }}
      >
        {/* Animation - reduce height so it doesn't push everything down */}
        <View style={{ marginBottom: hp(2) /* control gap below animation */ }}>
          <LottieView
            autoPlay
            ref={animation}
            style={{ width: 200, height: 200  }} 
            source={require("../../assets/lottie/food_logo.json")}
          />
        </View>

        {/* Title + subtitle grouped closely */}
        <View style={{ alignItems: "center", marginBottom: hp(3) }}>
          <Text
            style={{
              fontSize: hp(5),
              fontWeight: "800",
              color: "#fff",
              textAlign: "center",
              marginBottom: hp(0.5), // small gap between title and subtitle
            }}
          >
            Food Cafe
          </Text>
          <Text
            style={{
              fontSize: hp(2.3),
              fontWeight: "500",
              color: "#fff",
              textAlign: "center",
            }}
          >
            Explore some delicious Food
          </Text>
        </View>

        {/* Button centered and reasonably sized */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Home")}
          activeOpacity={0.85}
          style={{
            backgroundColor: "#fff",
            paddingVertical: hp(1.4),
            paddingHorizontal: wp(8),
            borderRadius: hp(1.5),
            minWidth: wp(50),
            alignItems: "center",
            justifyContent: "center",
            // Shadow (iOS)
            shadowColor: "#000",
            shadowOpacity: 0.12,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 4 },
            // Elevation (Android)
            elevation: 3,
          }}
        >
          <Text style={{ 
            color:"#f64e32",
            fontWeight: "700", 
            fontSize: hp(2.3), 
            textAlign: "center"

             }}>
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;



