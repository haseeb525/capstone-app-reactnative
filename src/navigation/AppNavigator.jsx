import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import TabNavigator from './TabNavigator';

function LoadingScreen() {
    const { colors } = useTheme();
    const styles = createStyles(colors);
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.loadingText}>Checking saved session...</Text>
        </View>
    );
}

function AppNavigator() {
    const { isLoading, isAuthenticated } = useAuth();
    // FIXED: Destructured isDarkMode to supply to React Navigation's core engine
    const { colors, isDarkMode } = useTheme();
    
    const navigationTheme = {
        ...DefaultTheme,
        dark: isDarkMode, // FIXED: Informs React Navigation of the system state
        colors: {
            ...DefaultTheme.colors,
            background: colors.background,
            card: colors.surface,
            text: colors.text,
            border: colors.border,
            primary: colors.primary,
        },
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <NavigationContainer theme={navigationTheme}>
            {isAuthenticated ? <TabNavigator /> : <AuthNavigator />}
        </NavigationContainer>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        loadingContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.background,
        },
        loadingText: {
            marginTop: 12,
            color: colors.mutedText,
            fontSize: 14,
        },
    });
}

export default AppNavigator;