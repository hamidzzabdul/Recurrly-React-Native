import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const signIn = () => {
  return (
    <View>
      <Text>sign-in</Text>
      <Link href="/(auth)/sign-up" className="text-blue-500">
        Sign Up
      </Link>
      <Link href="/" className="text-blue-500">
        Home
      </Link>
    </View>
  );
};

export default signIn;
