import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import useAuthStore from '../../store/authStore';
import api from '../../utils/api';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const login = useAuthStore((state) => state.login);

    const handleLogin = async () => {
        if (!email || !password) {
            alert('Please enter both email and password');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(data, data.token);
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error(error);
            alert(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView style={styles.scrollView}>
                <LinearGradient
                    colors={['#4F46E5', '#EC4899']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.header}
                >
                    <Animated.View entering={FadeInDown.delay(100).springify()}>
                        <Text style={styles.headerTitle}>Welcome</Text>
                        <Text style={styles.headerSubtitle}>Sign in to continue</Text>
                    </Animated.View>
                </LinearGradient>

                <View style={styles.formContainer}>
                    <Animated.View entering={FadeInUp.delay(200).springify()}>
                        <Text style={styles.label}>Email</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Enter your email"
                                placeholderTextColor="#9CA3AF"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                style={styles.input}
                            />
                        </View>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(300).springify()}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Enter your password"
                                placeholderTextColor="#9CA3AF"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                                style={styles.input}
                            />
                        </View>
                    </Animated.View>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('ForgotPassword')}
                        style={styles.forgotPassword}
                    >
                        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <Animated.View entering={FadeInUp.delay(400).springify()}>
                        <TouchableOpacity
                            onPress={handleLogin}
                            disabled={loading}
                            style={styles.buttonContainer}
                        >
                            <LinearGradient
                                colors={['#4F46E5', '#EC4899']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.button}
                            >
                                <Text style={styles.buttonText}>
                                    {loading ? 'Signing in...' : 'Sign In'}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animated.View>

                    <View style={styles.signupContainer}>
                        <Text style={styles.signupText}>Don't have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.signupLink}>Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        height: 256,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        color: '#fff',
        fontSize: 48,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 18,
        marginTop: 8,
        opacity: 0.8,
    },
    formContainer: {
        paddingHorizontal: 32,
        marginTop: 48,
    },
    label: {
        color: '#374151',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
    },
    inputContainer: {
        backgroundColor: '#F3F4F6',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    input: {
        color: '#1F2937',
        fontSize: 16,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotPasswordText: {
        color: '#4F46E5',
        fontWeight: '600',
    },
    buttonContainer: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    button: {
        padding: 20,
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 32,
    },
    signupText: {
        color: '#6B7280',
    },
    signupLink: {
        color: '#4F46E5',
        fontWeight: 'bold',
    },
});

export default LoginScreen;
