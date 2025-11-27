import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withDelay,
    Easing
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const Bubble = ({ delay, size, x, duration }) => {
    const translateY = useSharedValue(height + size);
    const opacity = useSharedValue(0);

    useEffect(() => {
        translateY.value = withDelay(
            delay,
            withRepeat(
                withTiming(-size, {
                    duration: duration,
                    easing: Easing.linear,
                }),
                -1, // Infinite repeat
                false
            )
        );
        opacity.value = withDelay(
            delay,
            withRepeat(
                withTiming(0.6, { duration: duration / 2, easing: Easing.sin }),
                -1,
                true
            )
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateY: translateY.value }],
            opacity: opacity.value,
        };
    });

    return (
        <Animated.View
            style={[
                styles.bubble,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    left: x,
                },
                animatedStyle,
            ]}
        />
    );
};

const BackgroundLayout = ({ children, style }) => {
    // Generate random bubbles
    const bubbles = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        size: Math.random() * 60 + 20, // 20-80px
        x: Math.random() * width,
        delay: Math.random() * 5000,
        duration: Math.random() * 5000 + 8000, // 8-13s
    }));

    return (
        <View style={[styles.container, style]}>
            <LinearGradient
                // colors={['#FDFBF7', '#FFF0F0', '#FFF5F5']} // Subtle warm/reddish tint
                colors={['#ffffff', '#f8f9fa', '#e9ecef']} // Very subtle grey/white for cleanliness
                style={StyleSheet.absoluteFill}
            />

            {/* Floating Bubbles Layer */}
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
                {bubbles.map((bubble) => (
                    <Bubble key={bubble.id} {...bubble} />
                ))}
            </View>

            {/* Content Layer */}
            <View style={styles.content}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
    },
    bubble: {
        position: 'absolute',
        backgroundColor: 'rgba(255, 75, 75, 0.08)', // Very faint red
    },
});

export default BackgroundLayout;
