import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const OTPVerificationScreen = ({ navigation, route }) => {
    const { email } = route.params || {};
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const inputRefs = useRef([]);

    const handleOtpChange = (value, index) => {
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyPress = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleVerify = async () => {
        const otpCode = otp.join('');
        if (otpCode.length !== 6) {
            alert('Please enter a 6-digit OTP');
            return;
        }

        setLoading(true);
        try {
            // TODO: API call
            setTimeout(() => {
                navigation.navigate('Login');
                setLoading(false);
            }, 1000);
        } catch (error) {
            setLoading(false);
            console.error(error);
        }
    };

    const handleResend = () => {
        alert('OTP resent to ' + email);
    };

    return (
        <ScrollView style={styles.container}>
            <LinearGradient
                colors={['#4F46E5', '#EC4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <Animated.View entering={FadeInDown.delay(100).springify()}>
                    <Text style={styles.headerTitle}>Verify OTP</Text>
                    <Text style={styles.headerSubtitle}>Enter the code sent to</Text>
                    <Text style={styles.headerEmail}>{email}</Text>
                </Animated.View>
            </LinearGradient>

            <View style={styles.contentContainer}>
                <Animated.View
                    entering={FadeInUp.delay(200).springify()}
                    style={styles.otpContainer}
                >
                    {otp.map((digit, index) => (
                        <View key={index} style={styles.otpInputWrapper}>
                            <TextInput
                                ref={(ref) => (inputRefs.current[index] = ref)}
                                value={digit}
                                onChangeText={(value) => handleOtpChange(value, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                                maxLength={1}
                                keyboardType="number-pad"
                                style={styles.otpInput}
                            />
                        </View>
                    ))}
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(300).springify()}>
                    <TouchableOpacity
                        onPress={handleVerify}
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
                                {loading ? 'Verifying...' : 'Verify OTP'}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>

                <View style={styles.resendContainer}>
                    <Text style={styles.resendText}>Didn't receive code? </Text>
                    <TouchableOpacity onPress={handleResend}>
                        <Text style={styles.resendLink}>Resend</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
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
    headerEmail: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: '600',
    },
    contentContainer: {
        paddingHorizontal: 32,
        marginTop: 48,
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    otpInputWrapper: {
        width: 56,
        height: 56,
        backgroundColor: '#F3F4F6',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    otpInput: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1F2937',
        textAlign: 'center',
        width: '100%',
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
    resendContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    resendText: {
        color: '#6B7280',
    },
    resendLink: {
        color: '#4F46E5',
        fontWeight: 'bold',
    },
});

export default OTPVerificationScreen;
