import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Modal,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';

const DEMO_PRODUCTS = [
    {
        id: '1',
        name: 'Luxury Leather Handbag',
        price: 12999,
        image: 'https://img.freepik.com/free-photo/beige-handbag-isolated-white-background_125540-1047.jpg',
        rating: 4.8,
        reviews: 124,
    },
    {
        id: '2',
        name: 'Sporty Running Shoes',
        price: 4599,
        image: 'https://img.freepik.com/free-photo/pair-trainers_144627-3800.jpg',
        rating: 4.5,
        reviews: 89,
    },
    {
        id: '3',
        name: 'Smart Watch Series 7',
        price: 24999,
        image: 'https://img.freepik.com/free-photo/smartwatch-screen-digital-device_53876-96809.jpg',
        rating: 4.9,
        reviews: 256,
    },
    {
        id: '4',
        name: 'Classic Sunglasses',
        price: 3499,
        image: 'https://img.freepik.com/free-photo/sunglasses-isolated-white-background_125540-1348.jpg',
        rating: 4.3,
        reviews: 45,
    },
    {
        id: '5',
        name: 'Denim Jacket',
        price: 2999,
        image: 'https://img.freepik.com/free-photo/blue-jean-jacket-isolated-white-background_125540-1076.jpg',
        rating: 4.6,
        reviews: 112,
    },
    {
        id: '6',
        name: 'Wireless Headphones',
        price: 8999,
        image: 'https://img.freepik.com/free-photo/wireless-headphones-isolated-white-background_125540-1288.jpg',
        rating: 4.7,
        reviews: 340,
    },
];

const ProductListScreen = ({ navigation, route }) => {
    const { category } = route.params || { category: 'All Products' };
    const [isFilterVisible, setIsFilterVisible] = useState(false);

    const renderProductItem = ({ item, index }) => (
        <Animated.View entering={FadeInUp.delay(index * 100)} style={styles.productCard}>
            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail', { product: item })}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: item.image }} style={styles.productImage} resizeMode="contain" />
                    <TouchableOpacity style={styles.heartButton}>
                        <Ionicons name="heart-outline" size={18} color="#333" />
                    </TouchableOpacity>
                </View>
                <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                    <View style={styles.ratingContainer}>
                        <Ionicons name="star" size={12} color="#FBBF24" />
                        <Text style={styles.ratingText}>{item.rating} ({item.reviews})</Text>
                    </View>
                    <Text style={styles.productPrice}>₹{item.price.toLocaleString()}</Text>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{category}</Text>
                <TouchableOpacity onPress={() => setIsFilterVisible(true)}>
                    <Ionicons name="options-outline" size={24} color="#111827" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={DEMO_PRODUCTS}
                renderItem={renderProductItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                columnWrapperStyle={styles.columnWrapper}
                showsVerticalScrollIndicator={false}
            />

            {/* Filter Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={isFilterVisible}
                onRequestClose={() => setIsFilterVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Sort & Filter</Text>
                            <TouchableOpacity onPress={() => setIsFilterVisible(false)}>
                                <Ionicons name="close" size={24} color="#111827" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.filterSection}>
                                <Text style={styles.filterLabel}>Categories</Text>
                                <View style={styles.chipContainer}>
                                    {['All', 'Clothes', 'Shoes', 'Bags'].map((cat) => (
                                        <TouchableOpacity key={cat} style={styles.chip}>
                                            <Text style={styles.chipText}>{cat}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            <View style={styles.filterSection}>
                                <Text style={styles.filterLabel}>Price Range</Text>
                                <View style={styles.priceRangeContainer}>
                                    <Text style={styles.priceText}>$50</Text>
                                    <View style={styles.priceLine} />
                                    <Text style={styles.priceText}>$200</Text>
                                </View>
                            </View>

                            <View style={styles.filterSection}>
                                <Text style={styles.filterLabel}>Sort By</Text>
                                <View style={styles.chipContainer}>
                                    {['Popular', 'Most Recent', 'Price High'].map((sort) => (
                                        <TouchableOpacity key={sort} style={styles.chip}>
                                            <Text style={styles.chipText}>{sort}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        </ScrollView>

                        <View style={styles.modalFooter}>
                            <TouchableOpacity style={styles.resetButton}>
                                <Text style={styles.resetText}>Reset</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.applyButton} onPress={() => setIsFilterVisible(false)}>
                                <Text style={styles.applyText}>Apply</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#fff',
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
    },
    listContent: {
        padding: 16,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    productCard: {
        width: '48%',
        backgroundColor: '#fff',
        borderRadius: 16,
        marginBottom: 16,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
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
    productInfo: {
        marginBottom: 4,
    },
    productName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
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
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 24,
        height: '70%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
    },
    filterSection: {
        marginBottom: 24,
    },
    filterLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 12,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginRight: 12,
        marginBottom: 12,
    },
    chipText: {
        color: '#6B7280',
        fontSize: 14,
    },
    priceRangeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    priceLine: {
        flex: 1,
        height: 2,
        backgroundColor: '#E5E7EB',
        marginHorizontal: 12,
    },
    priceText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
    },
    modalFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'auto',
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    resetButton: {
        padding: 16,
    },
    resetText: {
        color: '#6B7280',
        fontSize: 16,
        fontWeight: '600',
    },
    applyButton: {
        backgroundColor: '#111827',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 30,
    },
    applyText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ProductListScreen;
