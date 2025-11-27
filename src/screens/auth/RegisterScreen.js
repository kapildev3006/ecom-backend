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
import api from '../../utils/api';

const RegisterScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.post('/auth/register', {
                name,
                email,
                phone,
                password,
            });

            // Navigate to Login or auto-login
            alert('Registration successful! Please login.');
            navigation.navigate('Login');
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error(error);
            alert(error.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView style={styles.scrollView}>
                <LinearGradient
                    colors={['#EC4899', '#4F46E5']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.header}
                >
                    <Animated.View entering={FadeInDown.delay(100).springify()}>
                        <Text style={styles.headerTitle}>Sign Up</Text>
                        <Text style={styles.headerSubtitle}>Create a new account</Text>
                    </Animated.View>
                </LinearGradient>

                <View style={styles.formContainer}>
                    <Animated.View entering={FadeInUp.delay(200).springify()}>
                        <Text style={styles.label}>Full Name</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Enter your name"
                                placeholderTextColor="#9CA3AF"
                                value={name}
                                onChangeText={setName}
                                style={styles.input}
                            />
                        </View>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(250).springify()}>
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
                        <Text style={styles.label}>Phone</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Enter your phone"
                                placeholderTextColor="#9CA3AF"
                                value={phone}
                                onChangeText={setPhone}
                                keyboardType="phone-pad"
                                style={styles.input}
                            />
                        </View>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(350).springify()}>
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Create a password"
                                placeholderTextColor="#9CA3AF"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                                style={styles.input}
                            />
                        </View>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(400).springify()}>
                        <Text style={styles.label}>Confirm Password</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Confirm your password"
                                placeholderTextColor="#9CA3AF"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                                style={styles.input}
                            />
                        </View>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(450).springify()}>
                        <TouchableOpacity
                            onPress={handleRegister}
                            disabled={loading}
                            style={styles.buttonContainer}
                        >
                            <LinearGradient
                                colors={['#EC4899', '#4F46E5']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.button}
                            >
                                <Text style={styles.buttonText}>
                                    {loading ? 'Creating Account...' : 'Create Account'}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animated.View>

                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}>Sign In</Text>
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
        height: 224,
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
        marginTop: 32,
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
    buttonContainer: {
        borderRadius: 16,
        overflow: 'hidden',
        marginTop: 8,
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
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 32,
    },
    loginText: {
        color: '#6B7280',
    },
    loginLink: {
        color: '#4F46E5',
        fontWeight: 'bold',
    },
});

export default RegisterScreen;
