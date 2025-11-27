import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';

export default function TestNativeWind() {
    return (
        <SafeAreaView className="flex-1">
            <View className="flex-1 bg-blue-500 justify-center items-center">
                <View className="bg-white p-8 rounded-3xl shadow-lg mx-4">
                    <Text className="text-4xl font-bold text-gray-800 mb-4 text-center">
                        ✅ NativeWind Working!
                    </Text>
                    <Text className="text-lg text-gray-600 mb-4 text-center">
                        If you see colors and styling, it's working perfectly.
                    </Text>
                    <View className="bg-indigo-600 p-4 rounded-2xl">
                        <Text className="text-white text-center font-bold text-lg">
                            Styled Button
                        </Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}
