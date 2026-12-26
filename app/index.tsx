
import { Link } from "expo-router";
import { Text, View, Pressable } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 bg-white px-7 justify-center">

      {/* Logo */}
      <View className="mb-16 items-center">
        <View className="h-20 w-20 items-center justify-center rounded-[24px] bg-black">
          <Text className="text-4xl font-bold text-white">Q</Text>
        </View>

        <Text className="mt-5 text-3xl font-bold tracking-tight text-black">
          QuickUse
        </Text>

        <Text className="mt-2 text-base text-gray-500">
          Everything you need. One simple app.
        </Text>
      </View>

      {/* Welcome text */}
      <View className="mb-10">
        <Text className="text-4xl font-bold leading-tight text-black">
          Welcome to{"\n"}something better.
        </Text>

        <Text className="mt-4 text-base leading-6 text-gray-500">
          Discover a simpler way to manage your everyday tasks.
          Let's get started.
        </Text>
      </View>

      {/* Buttons */}
      <View className="gap-4">

        <Link href="/(auth)/sign-in" asChild>
          <Pressable className="h-14 items-center justify-center rounded-full bg-black">
            <Text className="text-base font-semibold text-white">
              Sign In
            </Text>
          </Pressable>
        </Link>

        <Link href="/(auth)/sign-up" asChild>
          <Pressable className="h-14 items-center justify-center rounded-full border border-gray-300 bg-white">
            <Text className="text-base font-semibold text-black">
              Create Account
            </Text>
          </Pressable>
        </Link>

        <Link href="/onboarding" asChild>
          <Pressable className="mt-2 items-center py-3">
            <Text className="text-sm font-medium text-gray-500">
              Explore QuickUse →
            </Text>
          </Pressable>
        </Link>

      </View>

      {/* Footer */}
      <View className="absolute bottom-10 left-0 right-0 items-center">
        <Text className="text-xs text-gray-400">
          Designed for simplicity.
        </Text>
      </View>

    </View>
  );
}
