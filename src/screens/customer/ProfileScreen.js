import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useAuthStore from '../../store/authStore';

const ProfileScreen = ({ navigation }) => {
    const { user, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    };

    const menuItems = [
        { icon: 'person-outline', label: 'Edit Profile' },
        { icon: 'location-outline', label: 'Shipping Address' },
        { icon: 'card-outline', label: 'Payment Methods' },
        { icon: 'time-outline', label: 'Order History' },
        { icon: 'notifications-outline', label: 'Notifications' },
        { icon: 'help-circle-outline', label: 'Help & Support' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                </View>

                {/* Profile Info */}
                <View style={styles.profileInfo}>
                    <Image
                        source={{ uri: `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=random` }}
                        style={styles.avatar}
                    />
                    <Text style={styles.name}>{user?.name || 'Guest User'}</Text>
                    <Text style={styles.email}>{user?.email || 'guest@example.com'}</Text>
                </View>

                {/* Menu */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity key={index} style={styles.menuItem}>
                            <View style={styles.menuIconContainer}>
                                <Ionicons name={item.icon} size={20} color="#333" />
                            </View>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                            <Ionicons name="chevron-forward" size={20} color="#ccc" />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Logout Button */}
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={20} color="#FF4B4B" />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>
            </ScrollView>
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
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    profileInfo: {
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#fff',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    email: {
        fontSize: 14,
        color: '#666',
    },
    menuContainer: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    menuIconContainer: {
        width: 40,
        height: 40,
        backgroundColor: '#F9F9F9',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuLabel: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 24,
        padding: 16,
        backgroundColor: '#FFF0F0',
        borderRadius: 12,
    },
    logoutText: {
        color: '#FF4B4B',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 8,
    },
});

export default ProfileScreen;
