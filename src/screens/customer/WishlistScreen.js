import React from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const WISHLIST_ITEMS = [
    {
        id: '1',
        name: 'Luxury Leather Handbag',
        price: 12999,
        image: 'https://img.freepik.com/free-photo/beige-handbag-isolated-white-background_125540-1047.jpg',
        inStock: true,
    },
    {
        id: '3',
        name: 'Smart Watch Series 7',
        price: 24999,
        image: 'https://img.freepik.com/free-photo/smartwatch-screen-digital-device_53876-96809.jpg',
        inStock: true,
    },
    {
        id: '5',
        name: 'Denim Jacket',
        price: 2999,
        image: 'https://img.freepik.com/free-photo/blue-jean-jacket-isolated-white-background_125540-1076.jpg',
        inStock: false,
    },
];

const WishlistScreen = ({ navigation }) => {
    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
        >
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <View style={styles.details}>
                <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
                <Text style={[styles.stockStatus, { color: item.inStock ? '#10B981' : '#EF4444' }]}>
                    {item.inStock ? 'In Stock' : 'Out of Stock'}
                </Text>
            </View>
            <TouchableOpacity style={styles.deleteButton}>
                <Ionicons name="trash-outline" size={20} color="#999" />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Wishlist</Text>
                <Text style={styles.itemCount}>{WISHLIST_ITEMS.length} Items</Text>
            </View>

            <FlatList
                data={WISHLIST_ITEMS}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        padding: 16,
        backgroundColor: '#fff',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 2,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    itemCount: {
        fontSize: 14,
        color: '#666',
    },
    listContent: {
        padding: 16,
    },
    itemContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        alignItems: 'center',
        elevation: 2,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: '#F9F9F9',
    },
    details: {
        flex: 1,
        marginLeft: 16,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF4B4B',
        marginBottom: 4,
    },
    stockStatus: {
        fontSize: 12,
        fontWeight: '500',
    },
    deleteButton: {
        padding: 8,
    },
});

export default WishlistScreen;
