import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    Dimensions,
    StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeInDown, FadeInUp, BounceIn } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const onboardingData = [
    {
        id: '1',
        title: 'Discover Amazing Products',
        description: 'Browse through thousands of products from trusted vendors worldwide',
        icon: '🛍️',
        gradient: ['#4F46E5', '#7C3AED'],
    },
    {
        id: '2',
        title: 'Secure Shopping',
        description: 'Shop with confidence using our secure payment gateway and buyer protection',
        icon: '🔒',
        gradient: ['#EC4899', '#F43F5E'],
    },
    {
        id: '3',
        title: 'Fast Delivery',
        description: 'Get your orders delivered to your doorstep quickly and safely',
        icon: '🚚',
        gradient: ['#F59E0B', '#EAB308'],
    },
    {
        id: '4',
        title: 'Start Shopping Now',
        description: 'Join millions of happy customers and start your shopping journey today',
        icon: '🎉',
        gradient: ['#10B981', '#059669'],
    },
];

const OnboardingScreen = ({ onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef(null);

    const handleNext = () => {
        if (currentIndex < onboardingData.length - 1) {
            flatListRef.current?.scrollToIndex({
                index: currentIndex + 1,
                animated: true,
            });
        } else {
            onComplete();
        }
    };

    const handleSkip = () => {
        onComplete();
    };

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index || 0);
        }
    }).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50,
    }).current;

    const renderItem = ({ item }) => (
        <View style={[styles.slide, { width, height }]}>
            <Animated.View entering={BounceIn.delay(200)}>
                <LinearGradient
                    colors={item.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradientCircle}
                >
                    <Text style={styles.icon}>{item.icon}</Text>
                </LinearGradient>
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(400)} style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
            </Animated.View>
        </View>
    );

    const Pagination = () => (
        <View style={styles.paginationContainer}>
            {onboardingData.map((_, index) => (
                <Animated.View
                    key={index}
                    entering={FadeIn.delay(index * 100)}
                    style={[
                        styles.paginationDot,
                        index === currentIndex ? styles.paginationDotActive : styles.paginationDotInactive,
                    ]}
                />
            ))}
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Skip Button */}
            {currentIndex < onboardingData.length - 1 && (
                <Animated.View entering={FadeInDown.delay(100)} style={styles.skipButtonContainer}>
                    <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
                        <Text style={styles.skipButtonText}>Skip</Text>
                    </TouchableOpacity>
                </Animated.View>
            )}

            <FlatList
                ref={flatListRef}
                data={onboardingData}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
                getItemLayout={(data, index) => ({
                    length: width,
                    offset: width * index,
                    index,
                })}
                onScrollToIndexFailed={(info) => {
                    const wait = new Promise(resolve => setTimeout(resolve, 500));
                    wait.then(() => {
                        flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
                    });
                }}
                onMomentumScrollEnd={(ev) => {
                    const index = Math.round(ev.nativeEvent.contentOffset.x / width);
                    setCurrentIndex(index);
                }}
            />

            <View style={styles.bottomContainer} pointerEvents="box-none">
                <Pagination />

                <Animated.View entering={FadeInUp.delay(200)} style={styles.buttonWrapper}>
                    <TouchableOpacity
                        onPress={handleNext}
                        style={styles.nextButtonContainer}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={onboardingData[currentIndex].gradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.nextButton}
                        >
                            <Text style={styles.nextButtonText}>
                                {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    slide: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    gradientCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    icon: {
        fontSize: 100,
    },
    textContainer: {
        alignItems: 'center',
        marginTop: 48,
    },
    title: {
        color: '#111827',
        fontSize: 36,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16,
    },
    description: {
        color: '#6B7280',
        fontSize: 18,
        textAlign: 'center',
        lineHeight: 28,
    },
    skipButtonContainer: {
        position: 'absolute',
        top: 48,
        right: 24,
        zIndex: 10,
    },
    skipButton: {
        backgroundColor: '#E5E7EB',
        paddingHorizontal: 24,
        paddingVertical: 8,
        borderRadius: 20,
    },
    skipButtonText: {
        color: '#1F2937',
        fontWeight: '600',
    },
    bottomContainer: {
        position: 'absolute',
        bottom: 48,
        width: '100%',
        paddingHorizontal: 32,
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 32,
    },
    paginationDot: {
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    paginationDotActive: {
        width: 32,
        backgroundColor: '#4F46E5',
    },
    paginationDotInactive: {
        width: 8,
        backgroundColor: '#D1D5DB',
    },
    nextButtonContainer: {
        borderRadius: 16,
        overflow: 'hidden',
        width: '100%',
    },
    buttonWrapper: {
        width: '100%',
    },
    nextButton: {
        padding: 20,
        alignItems: 'center',
    },
    nextButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default OnboardingScreen;
