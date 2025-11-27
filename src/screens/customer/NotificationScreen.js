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

const NOTIFICATIONS = [
    {
        id: '1',
        title: 'Order Delivered',
        message: 'Your order #ORD-2023-001 has been successfully delivered.',
        time: '2 hours ago',
        type: 'order',
        read: false,
    },
    {
        id: '2',
        title: 'Summer Sale is Live!',
        message: 'Get up to 50% off on all summer collections. Shop now!',
        time: '5 hours ago',
        type: 'promo',
        read: true,
    },
    {
        id: '3',
        title: 'Payment Successful',
        message: 'Payment of ₹4,599 for order #ORD-2023-002 was successful.',
        time: '1 day ago',
        type: 'payment',
        read: true,
    },
];

const NotificationScreen = () => {
    const getIcon = (type) => {
        switch (type) {
            case 'order': return 'cube-outline';
            case 'promo': return 'pricetag-outline';
            case 'payment': return 'card-outline';
            default: return 'notifications-outline';
        }
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity style={[styles.item, !item.read && styles.unreadItem]}>
            <View style={styles.iconContainer}>
                <Ionicons name={getIcon(item.type)} size={24} color="#FF4B4B" />
            </View>
            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                </View>
                <Text style={styles.message} numberOfLines={2}>{item.message}</Text>
            </View>
            {!item.read && <View style={styles.dot} />}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Notifications</Text>
                <TouchableOpacity>
                    <Text style={styles.markAllText}>Mark all as read</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={NOTIFICATIONS}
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
    markAllText: {
        color: '#FF4B4B',
        fontSize: 14,
        fontWeight: '600',
    },
    listContent: {
        padding: 16,
    },
    item: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
    },
    unreadItem: {
        backgroundColor: '#FFF5F5',
    },
    iconContainer: {
        width: 48,
        height: 48,
        backgroundColor: '#F9F9F9',
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    time: {
        fontSize: 12,
        color: '#999',
        marginLeft: 8,
    },
    message: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FF4B4B',
        marginLeft: 8,
    },
});

export default NotificationScreen;
