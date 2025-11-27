import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TRANSACTIONS = [
    {
        id: 'ORD-2023-001',
        date: '2023-11-25',
        amount: 12999,
        status: 'Delivered',
        items: 'Luxury Leather Handbag',
    },
    {
        id: 'ORD-2023-002',
        date: '2023-11-20',
        amount: 4599,
        status: 'Processing',
        items: 'Sporty Running Shoes',
    },
    {
        id: 'ORD-2023-003',
        date: '2023-11-15',
        amount: 3499,
        status: 'Cancelled',
        items: 'Classic Sunglasses',
    },
];

const TransactionScreen = () => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return '#10B981';
            case 'Processing': return '#F59E0B';
            case 'Cancelled': return '#EF4444';
            default: return '#6B7280';
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.iconContainer}>
                    <Ionicons name="receipt-outline" size={24} color="#FF4B4B" />
                </View>
                <View style={styles.headerText}>
                    <Text style={styles.orderId}>{item.id}</Text>
                    <Text style={styles.date}>{item.date}</Text>
                </View>
                <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
                    {item.status}
                </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.cardBody}>
                <Text style={styles.itemsLabel}>Items:</Text>
                <Text style={styles.itemsText}>{item.items}</Text>
                <View style={styles.amountContainer}>
                    <Text style={styles.amountLabel}>Total Amount:</Text>
                    <Text style={styles.amount}>₹{item.amount.toLocaleString()}</Text>
                </View>
            </View>

            <TouchableOpacity style={styles.detailsButton}>
                <Text style={styles.detailsButtonText}>View Details</Text>
                <Ionicons name="chevron-forward" size={16} color="#FF4B4B" />
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Transactions</Text>
            </View>

            <FlatList
                data={TRANSACTIONS}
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
        elevation: 2,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    listContent: {
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 40,
        height: 40,
        backgroundColor: '#FFF0F0',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerText: {
        flex: 1,
    },
    orderId: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    date: {
        fontSize: 12,
        color: '#999',
    },
    status: {
        fontSize: 12,
        fontWeight: 'bold',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        backgroundColor: '#F3F4F6',
    },
    divider: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginVertical: 12,
    },
    cardBody: {
        marginBottom: 12,
    },
    itemsLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 2,
    },
    itemsText: {
        fontSize: 14,
        color: '#333',
        marginBottom: 8,
    },
    amountContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    amountLabel: {
        fontSize: 14,
        color: '#666',
    },
    amount: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    detailsButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    detailsButtonText: {
        color: '#FF4B4B',
        fontSize: 14,
        fontWeight: '600',
        marginRight: 4,
    },
});

export default TransactionScreen;
