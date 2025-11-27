import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    TextInput,
    Dimensions,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const CATEGORIES = [
    { id: '1', name: 'All' },
    { id: '2', name: 'Clothes' },
    { id: '3', name: 'Shoes' },
    { id: '4', name: 'Bags' },
    { id: '5', name: 'Watches' },
    { id: '6', name: 'Jewelry' },
];

const SPECIAL_OFFERS = [
    {
        id: '1',
        title: '30%',
        subtitle: "Today's Special!",
        description: 'Get discount for every order, only valid for today',
        image: 'https://img.freepik.com/free-photo/fashion-portrait-young-elegant-woman_1328-2743.jpg',
        color: ['#9CA3AF', '#4B5563'], // Greyish
    },
    {
        id: '2',
        title: '25%',
        subtitle: 'Weekend Deal',
        description: 'Get discount for weekend orders',
        image: 'https://img.freepik.com/free-photo/headphones-isolated-white-background_125540-1288.jpg',
        color: ['#60A5FA', '#2563EB'], // Blueish
    },
    {
        id: '3',
        title: '40%',
        subtitle: 'New Arrivals',
        description: 'Get discount for new arrivals',
        image: 'https://img.freepik.com/free-photo/pair-trainers_144627-3800.jpg',
        color: ['#F87171', '#DC2626'], // Reddish
    },
    {
        id: '4',
        title: '20%',
        subtitle: 'Black Friday',
        description: 'Get discount for Black Friday',
        image: 'https://img.freepik.com/free-photo/camera-isolated-white-background_125540-1076.jpg',
        color: ['#34D399', '#059669'], // Greenish
    },
];

const PRODUCTS = [
    {
        id: '1',
        name: 'Snake Leather Bag',
        price: 4500,
        rating: 4.5,
        image: 'https://img.freepik.com/free-photo/beige-handbag-isolated-white-background_125540-1047.jpg',
        category: 'Bags',
    },
    {
        id: '2',
        name: 'Suga Leather Shoes',
        price: 3800,
        rating: 4.7,
        image: 'https://img.freepik.com/free-photo/men-shoes_1203-8436.jpg',
        category: 'Shoes',
    },
    {
        id: '3',
        name: 'Leather Casual Suit',
        price: 2500,
        rating: 4.2,
        image: 'https://img.freepik.com/free-photo/portrait-handsome-smiling-stylish-young-man-model-wearing-jeans-clothes-sunglasses-fashion-man_158538-5023.jpg',
        category: 'Clothes',
    },
    {
        id: '4',
        name: 'Black Leather Bag',
        price: 3200,
        rating: 4.8,
        image: 'https://img.freepik.com/free-photo/black-handbag-isolated-white-background_125540-1050.jpg',
        category: 'Bags',
    },
    {
        id: '5',
        name: 'Smart Watch',
        price: 1500,
        rating: 4.6,
        image: 'https://img.freepik.com/free-photo/smartwatch-screen-digital-device_53876-96809.jpg',
        category: 'Watches',
    },
    {
        id: '6',
        name: 'Running Shoes',
        price: 2100,
        rating: 4.4,
        image: 'https://img.freepik.com/free-photo/pair-trainers_144627-3800.jpg',
        category: 'Shoes',
    },
];

const HomeScreen = ({ navigation }) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory);

    const renderBannerItem = ({ item }) => (
        <View style={styles.bannerContainer}>
            <LinearGradient
                colors={['#F3F4F6', '#E5E7EB']}
                style={styles.banner}
            >
                <View style={styles.bannerContent}>
                    <Text style={styles.bannerTitle}>{item.title}</Text>
                    <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
                    <Text style={styles.bannerDescription}>{item.description}</Text>
                </View>
                <Image source={{ uri: item.image }} style={styles.bannerImage} resizeMode="contain" />
            </LinearGradient>
        </View>
    );

    const renderProductCard = ({ item, index }) => (
        <Animated.View
            entering={FadeInDown.delay(index * 100)}
            style={styles.productCard}
        >
            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { product: item })}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: item.image }} style={styles.productImage} resizeMode="contain" />
                    <TouchableOpacity style={styles.heartButton}>
                        <Ionicons name="heart-outline" size={18} color="#333" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.ratingRow}>
                    <Ionicons name="star" size={12} color="#333" />
                    <Text style={styles.ratingText}>{item.rating} | 235 reviews</Text>
                </View>
                <Text style={styles.productPrice}>₹{item.price.toLocaleString()}</Text>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Header & Search */}
                <View style={styles.header}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity onPress={() => navigation.openDrawer && navigation.openDrawer()}>
                            <Ionicons name="menu-outline" size={24} color="#333" />
                        </TouchableOpacity>
                        <View style={styles.locationContainer}>
                            <Ionicons name="location-outline" size={16} color="#666" />
                            <Text style={styles.locationText}>New York, USA</Text>
                        </View>
                        <TouchableOpacity>
                            <Image
                                source={{ uri: 'https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg' }}
                                style={styles.avatar}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchContainer}>
                        <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
                        <TextInput
                            placeholder="Search..."
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            style={styles.searchInput}
                        />
                        <TouchableOpacity style={styles.filterButton}>
                            <Ionicons name="options-outline" size={20} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Special Offers */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Special Offers</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={SPECIAL_OFFERS}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        renderItem={renderBannerItem}
                        keyExtractor={item => item.id}
                        contentContainerStyle={styles.bannerList}
                        snapToInterval={width - 40}
                        decelerationRate="fast"
                    />
                </View>

                {/* New Popular (Categories & Grid) */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>New Popular</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoryList}
                    >
                        {CATEGORIES.map((cat) => (
                            <TouchableOpacity
                                key={cat.id}
                                style={[
                                    styles.categoryChip,
                                    activeCategory === cat.name && styles.activeCategoryChip
                                ]}
                                onPress={() => setActiveCategory(cat.name)}
                            >
                                <Text style={[
                                    styles.categoryChipText,
                                    activeCategory === cat.name && styles.activeCategoryChipText
                                ]}>
                                    {cat.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <View style={styles.productsGrid}>
                        {filteredProducts.map((item, index) => (
                            <View key={item.id} style={styles.gridItemWrapper}>
                                {renderProductCard({ item, index })}
                            </View>
                        ))}
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 10,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationText: {
        marginLeft: 4,
        color: '#666',
        fontSize: 14,
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 48,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#333',
    },
    filterButton: {
        backgroundColor: '#111827',
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    section: {
        marginTop: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
    },
    seeAllText: {
        color: '#6B7280',
        fontSize: 14,
    },
    bannerList: {
        paddingHorizontal: 20,
    },
    bannerContainer: {
        width: width - 60,
        marginRight: 16,
    },
    banner: {
        borderRadius: 20,
        padding: 20,
        height: 160,
        flexDirection: 'row',
        overflow: 'hidden',
        position: 'relative',
    },
    bannerContent: {
        flex: 1,
        zIndex: 1,
        justifyContent: 'center',
    },
    bannerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    bannerSubtitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
    },
    bannerDescription: {
        fontSize: 12,
        color: '#6B7280',
        maxWidth: '80%',
    },
    bannerImage: {
        width: 120,
        height: 160,
        position: 'absolute',
        right: 0,
        bottom: 0,
    },
    categoryList: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    categoryChip: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginRight: 12,
        backgroundColor: '#fff',
    },
    activeCategoryChip: {
        backgroundColor: '#111827',
        borderColor: '#111827',
    },
    categoryChipText: {
        fontSize: 14,
        color: '#6B7280',
        fontWeight: '500',
    },
    activeCategoryChipText: {
        color: '#fff',
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 12,
    },
    gridItemWrapper: {
        width: '50%',
        padding: 8,
    },
    productCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        // Elevation for Android
        elevation: 2,
    },
    imageContainer: {
        width: '100%',
        height: 140,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        marginBottom: 12,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    productImage: {
        width: '90%',
        height: '90%',
    },
    heartButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    productName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    ratingText: {
        fontSize: 10,
        color: '#6B7280',
        marginLeft: 4,
    },
    productPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
    },
});

export default HomeScreen;
