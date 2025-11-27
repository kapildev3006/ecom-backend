import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useCartStore from '../../store/cartStore';

const CheckoutScreen = ({ navigation }) => {
    const { getTotalPrice } = useCartStore();
    const [selectedShipping, setSelectedShipping] = useState('economy');

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Checkout</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

                {/* Shipping Address */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Shipping Address</Text>
                        <TouchableOpacity>
                            <Ionicons name="pencil" size={20} color="#111827" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.addressCard}>
                        <View style={styles.addressIcon}>
                            <Ionicons name="location" size={24} color="#111827" />
                        </View>
                        <View style={styles.addressInfo}>
                            <Text style={styles.addressName}>Home</Text>
                            <Text style={styles.addressText}>123 Main Street, New York, NY 10001</Text>
                        </View>
                        <TouchableOpacity>
                            <Ionicons name="checkmark-circle" size={24} color="#111827" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Choose Shipping */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Choose Shipping</Text>

                    <TouchableOpacity
                        style={[styles.shippingOption, selectedShipping === 'economy' && styles.selectedShipping]}
                        onPress={() => setSelectedShipping('economy')}
                    >
                        <Ionicons name="cube-outline" size={24} color="#111827" />
                        <View style={styles.shippingInfo}>
                            <Text style={styles.shippingName}>Economy</Text>
                            <Text style={styles.shippingTime}>Estimated Arrival, Dec 20-23</Text>
                        </View>
                        <Text style={styles.shippingPrice}>$10</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.shippingOption, selectedShipping === 'express' && styles.selectedShipping]}
                        onPress={() => setSelectedShipping('express')}
                    >
                        <Ionicons name="rocket-outline" size={24} color="#111827" />
                        <View style={styles.shippingInfo}>
                            <Text style={styles.shippingName}>Express</Text>
                            <Text style={styles.shippingTime}>Estimated Arrival, Dec 18-20</Text>
                        </View>
                        <Text style={styles.shippingPrice}>$25</Text>
                    </TouchableOpacity>
                </View>

                {/* Promo Code */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Promo Code</Text>
                    <View style={styles.promoContainer}>
                        <Text style={styles.promoPlaceholder}>Enter Promo Code</Text>
                        <TouchableOpacity style={styles.addPromoButton}>
                            <Ionicons name="add" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Payment Methods */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Payment Methods</Text>
                        <TouchableOpacity>
                            <Text style={styles.changeText}>Change</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.paymentCard}>
                        <View style={styles.paymentIcon}>
                            <Ionicons name="card" size={24} color="#111827" />
                        </View>
                        <Text style={styles.paymentText}>**** **** **** 4242</Text>
                        <Ionicons name="checkmark-circle" size={24} color="#111827" />
                    </View>
                </View>

                {/* Order Summary */}
                <View style={styles.summarySection}>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Amount</Text>
                        <Text style={styles.summaryValue}>₹{getTotalPrice().toLocaleString()}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Shipping</Text>
                        <Text style={styles.summaryValue}>₹{selectedShipping === 'economy' ? 800 : 2000}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.summaryRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>
                            ₹{(getTotalPrice() + (selectedShipping === 'economy' ? 800 : 2000)).toLocaleString()}
                        </Text>
                    </View>
                </View>

            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.payButton}>
                    <Text style={styles.payButtonText}>Continue to Payment</Text>
                    <Ionicons name="arrow-forward" size={20} color="#fff" />
                </TouchableOpacity>
            </View>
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
    content: {
        padding: 20,
        paddingBottom: 100,
    },
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 12,
    },
    changeText: {
        color: '#6B7280',
        fontSize: 14,
    },
    addressCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    addressIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    addressInfo: {
        flex: 1,
    },
    addressName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    addressText: {
        fontSize: 14,
        color: '#6B7280',
    },
    shippingOption: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    selectedShipping: {
        borderColor: '#111827',
        backgroundColor: '#F9FAFB',
    },
    shippingInfo: {
        flex: 1,
        marginLeft: 12,
    },
    shippingName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    shippingTime: {
        fontSize: 12,
        color: '#6B7280',
    },
    shippingPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
    },
    promoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 16,
        justifyContent: 'space-between',
    },
    promoPlaceholder: {
        color: '#9CA3AF',
        marginLeft: 8,
    },
    addPromoButton: {
        backgroundColor: '#111827',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    paymentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
    },
    paymentIcon: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    paymentText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    summarySection: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        marginTop: 8,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    summaryLabel: {
        fontSize: 14,
        color: '#6B7280',
    },
    summaryValue: {
        fontSize: 14,
        color: '#111827',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 12,
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
    },
    totalValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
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
    payButton: {
        backgroundColor: '#111827',
        paddingVertical: 18,
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    payButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginRight: 8,
    },
});

export default CheckoutScreen;
