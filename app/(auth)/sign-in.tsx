
import React from "react";
import { Link } from "expo-router";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View className="flex-1 justify-center px-7">

          {/* Heading */}
          <View className="mb-12">
            <Text className="text-4xl font-bold tracking-tight text-black">
              Welcome back.
            </Text>

            <Text className="mt-3 text-base text-gray-500">
              Sign in to continue to QuickUse.
            </Text>
          </View>

          {/* Email */}
          <View className="mb-5">
            <Text className="mb-2 text-sm font-semibold text-gray-700">
              Email Address
            </Text>

            <TextInput
              placeholder="name@example.com"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              className="h-14 rounded-2xl border border-gray-200 bg-gray-50 px-4 text-base text-black"
            />
          </View>

          {/* Password */}
          <View className="mb-3">
            <Text className="mb-2 text-sm font-semibold text-gray-700">
              Password
            </Text>

            <TextInput
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              autoComplete="current-password"
              className="h-14 rounded-2xl border border-gray-200 bg-gray-50 px-4 text-base text-black"
            />
          </View>

          {/* Forgot password */}
          <Pressable className="mb-8 self-end">
            <Text className="text-sm font-semibold text-black">
              Forgot Password?
            </Text>
          </Pressable>

          {/* Sign In Button */}
          <Pressable className="h-14 items-center justify-center rounded-full bg-black active:opacity-80">
            <Text className="text-base font-semibold text-white">
              Sign In
            </Text>
          </Pressable>

          {/* Sign Up */}
          <View className="mt-8 flex-row justify-center">
            <Text className="text-sm text-gray-500">
              Don't have an account?{" "}
            </Text>

            <Link href="/(auth)/sign-up">
              <Text className="text-sm font-bold text-black">
                Sign Up
              </Text>
            </Link>
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignIn;
