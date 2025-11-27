import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import useAuthStore from '../../store/authStore';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const login = useAuthStore((state) => state.login);

    const handleLogin = async () => {
        setLoading(true);
        try {
            // TODO: API call
            setTimeout(() => {
                login({ name: 'Test User', email }, 'fake-token');
                setLoading(false);
            }, 1000);
        } catch (error) {
            setLoading(false);
            console.error(error);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
        >
            <ScrollView className="flex-1 bg-white">
                <LinearGradient
                    colors={['#4F46E5', '#EC4899']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="h-64 rounded-b-[40px] justify-center items-center"
                >
                    <Animated.View entering={FadeInDown.delay(100).springify()}>
                        <Text className="text-white text-5xl font-bold">Welcome</Text>
                        <Text className="text-white text-center text-lg mt-2 opacity-80">
                            Sign in to continue
                        </Text>
                    </Animated.View>
                </LinearGradient>

                <View className="px-8 mt-12">
                    <Animated.View entering={FadeInUp.delay(200).springify()}>
                        <Text className="text-gray-700 text-sm font-semibold mb-2">Email</Text>
                        <View className="bg-gray-100 rounded-2xl p-4 mb-4">
                            <TextInput
                                placeholder="Enter your email"
                                placeholderTextColor="#9CA3AF"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                className="text-gray-800"
                            />
                        </View>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(300).springify()}>
                        <Text className="text-gray-700 text-sm font-semibold mb-2">Password</Text>
                        <View className="bg-gray-100 rounded-2xl p-4 mb-2">
                            <TextInput
                                placeholder="Enter your password"
                                placeholderTextColor="#9CA3AF"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                                className="text-gray-800"
                            />
                        </View>
                    </Animated.View>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('ForgotPassword')}
                        className="self-end mb-6"
                    >
                        <Text className="text-primary font-semibold">Forgot Password?</Text>
                    </TouchableOpacity>

                    <Animated.View entering={FadeInUp.delay(400).springify()}>
                        <TouchableOpacity
                            onPress={handleLogin}
                            disabled={loading}
                            className="overflow-hidden rounded-2xl"
                        >
                            <LinearGradient
                                colors={['#4F46E5', '#EC4899']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                className="p-5"
                            >
                                <Text className="text-white text-center text-lg font-bold">
                                    {loading ? 'Signing in...' : 'Sign In'}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animated.View>

                    <View className="flex-row justify-center items-center mt-8">
                        <Text className="text-gray-600">Don't have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text className="text-primary font-bold">Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

export default LoginScreen;
