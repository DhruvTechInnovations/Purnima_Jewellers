import { HapticTab } from '@/components/haptic-tab';
import { Tabs } from 'expo-router';
import { BookOpen, Home, ShoppingBag, User } from 'lucide-react-native';
import React from 'react';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';

export default function AuthLayout() {
    const insets = useSafeAreaInsets();

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: theme.colors.burgundy,
                tabBarInactiveTintColor: '#A39788',
                tabBarButton: HapticTab,
                tabBarStyle: {
                    backgroundColor: Platform.OS === 'ios' ? 'rgba(255, 253, 247, 0.95)' : '#FFFDF7',
                    borderTopWidth: 1,
                    borderTopColor: '#F0E6C8',
                    elevation: Platform.OS === 'ios' ? 0 : 8,
                    height: Platform.OS === 'ios'
                        ? 60 + insets.bottom
                        : 65 + insets.bottom,
                    paddingBottom: Platform.OS === 'ios'
                        ? insets.bottom + 8
                        : (insets.bottom > 0 ? insets.bottom + 6 : 12),
                    paddingTop: 8,
                    shadowColor: '#5f2f3a',
                    shadowOpacity: 0.06,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: -4 },
                    position: Platform.OS === 'ios' ? 'absolute' : 'relative',
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontFamily: 'Poppins-Medium',
                    marginTop: 2,
                },
                headerStyle: {
                    backgroundColor: '#FFFDF7',
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0E6C8',
                    elevation: 0,
                    shadowOpacity: 0,
                },
                headerTitleStyle: {
                    color: theme.colors.burgundy,
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: 20,
                },
                headerTintColor: theme.colors.burgundy,
            }}
        >
            <Tabs.Screen
                name="Dashboard"
                options={{
                    title: 'Home',
                    headerTitle: 'Purnima Jewellers',
                    tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="Shop"
                options={{
                    title: 'Shop',
                    headerTitle: 'Our Collection',
                    tabBarIcon: ({ color, size }) => <ShoppingBag size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="Passbook"
                options={{
                    title: 'Passbook',
                    headerTitle: 'My Passbook',
                    tabBarIcon: ({ color, size }) => <BookOpen size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="Profile"
                options={{
                    title: 'Profile',
                    headerTitle: 'My Profile',
                    tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="ProductDetails"
                options={{
                    title: 'Product Details',
                    headerShown: false,
                    href: null
                }}
            />
        </Tabs>
    );
}
