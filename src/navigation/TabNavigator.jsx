import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from '../screens/home/HomeScreen';
import DetailsScreen from '../screens/details/DetailsScreen';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

function HomeStackNavigator() {
	const { colors } = useTheme();
	const styles = createStyles(colors);
    return (
        <HomeStack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: colors.surface,
                },
                headerTintColor: colors.text,
                contentStyle: {
                    backgroundColor: colors.background,
                },
            }}
        >
            <HomeStack.Screen name="HomeScreen" component={HomeScreen} options={{ title: 'Home' }} />
            <HomeStack.Screen name="DetailsScreen" component={DetailsScreen} options={{ title: 'Details' }} />
        </HomeStack.Navigator>
    );
}

function TabLabel({ focused, symbol }) {
	const { colors } = useTheme();
	const styles = createStyles(colors);
    return (
        <View style={[styles.tabLabel, focused && styles.tabLabelActive]}>
            <Text style={[styles.tabText, focused && styles.tabTextActive]}>{symbol}</Text>
        </View>
    );
}

function TabNavigator() {
	const { colors } = useTheme();
	const styles = createStyles(colors);
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.mutedText,
                tabBarShowLabel: false,
                tabBarItemStyle: styles.tabItem,
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeStackNavigator}
                options={{
                    tabBarIcon: ({ focused }) => <TabLabel focused={focused} symbol="⌂" />,
                }}
            />
            <Tab.Screen
                name="FavoritesTab"
                component={FavoritesScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabLabel focused={focused} symbol="✧" />,
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabLabel focused={focused} symbol="𖨆" />,
                }}
            />
            <Tab.Screen
                name="SettingsTab"
                component={SettingsScreen}
                options={{
                    tabBarIcon: ({ focused }) => <TabLabel focused={focused} symbol="⚙︎" />,
                }}
            />
        </Tab.Navigator>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        tabBar: {
            borderTopColor: colors.border,
            backgroundColor: colors.surface,
            paddingTop: 10,
            paddingBottom: 10,
        },
        tabItem: {
            justifyContent: 'center',
            alignItems: 'center',
        },
        tabLabel: {
            width: 42,
            height: 42,
            borderRadius: 21,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'transparent',
        },
        tabLabelActive: {
            backgroundColor: colors.tabActiveBackground,
        },
        tabText: {
            fontSize: 18,
            fontWeight: '600',
            color: colors.mutedText,
            textAlign: 'center',
            lineHeight: 22,
            includeFontPadding: false,
        },
        tabTextActive: {
            color: colors.primary,
        },
    });
}

export default TabNavigator;