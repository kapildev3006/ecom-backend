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
import useCartStore from '../../store/cartStore';

const CartScreen = ({ navigation }) => {
    const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();

    const renderCartItem = ({ item }) => (
        <View style={styles.cartItem}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="contain" />
            </View>
            <View style={styles.itemDetails}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.itemVariant}>Size: {item.selectedSize || 'M'} | Color: Black</Text>
                <Text style={styles.itemPrice}>₹{item.price.toLocaleString()}</Text>

                <View style={styles.actionRow}>
                    <View style={styles.quantityControls}>
                        <TouchableOpacity
                            onPress={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            style={styles.quantityButton}
                        >
                            <Ionicons name="remove" size={16} color="#333" />
                        </TouchableOpacity>
                        <Text style={styles.quantityText}>{item.quantity}</Text>
                        <TouchableOpacity
                            onPress={() => updateQuantity(item.id, item.quantity + 1)}
                            style={styles.quantityButton}
                        >
                            <Ionicons name="add" size={16} color="#333" />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.deleteButton}>
                        <Ionicons name="trash-outline" size={20} color="#EF4444" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Cart</Text>
                <TouchableOpacity>
                    <Ionicons name="notifications-outline" size={24} color="#111827" />
                </TouchableOpacity>
            </View>

            {items.length === 0 ? (
                <View style={styles.emptyCart}>
                    <View style={styles.emptyIconContainer}>
                        <Ionicons name="cart-outline" size={64} color="#9CA3AF" />
                    </View>
                    <Text style={styles.emptyText}>Your cart is empty</Text>
                    <Text style={styles.emptySubText}>Looks like you haven't added anything to your cart yet</Text>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Home')}
                        style={styles.shopNowButton}
                    >
                        <Text style={styles.shopNowText}>Start Shopping</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    <FlatList
                        data={items}
                        renderItem={renderCartItem}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                    />
                    <View style={styles.footer}>
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Total ({items.length} items):</Text>
                            <Text style={styles.totalAmount}>₹{getTotalPrice().toLocaleString()}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.checkoutButton}
                            onPress={() => navigation.navigate('Checkout')}
                        >
                            <Text style={styles.checkoutText}>Proceed to Checkout</Text>
                            <Ionicons name="arrow-forward" size={20} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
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
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
    },
    listContent: {
        padding: 20,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    imageContainer: {
        width: 100,
        height: 100,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemImage: {
        width: '80%',
        height: '80%',
    },
    itemDetails: {
        flex: 1,
        marginLeft: 16,
        justifyContent: 'space-between',
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    itemVariant: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 8,
    },
    itemPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    quantityControls: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 20,
        padding: 4,
    },
    quantityButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 1,
    },
    quantityText: {
        marginHorizontal: 12,
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    deleteButton: {
        padding: 8,
        backgroundColor: '#FEE2E2',
        borderRadius: 12,
    },
    footer: {
        padding: 24,
        backgroundColor: '#fff',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    totalLabel: {
        fontSize: 16,
        color: '#6B7280',
    },
    totalAmount: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
    },
    checkoutButton: {
        backgroundColor: '#111827',
        paddingVertical: 18,
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkoutText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginRight: 8,
    },
    emptyCart: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyIconContainer: {
        width: 120,
        height: 120,
        backgroundColor: '#F3F4F6',
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emptyText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 8,
    },
    emptySubText: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        marginBottom: 32,
    },
    shopNowButton: {
        backgroundColor: '#111827',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 30,
    },
    shopNowText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default CartScreen;
