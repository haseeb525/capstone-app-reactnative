import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
// FIXED: Imported StatusBar to control device native UI style
import { ScrollView, StyleSheet, View, StatusBar } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

function Screen({ children, contentStyle, scrollable = false, style }) {
    // FIXED: Destructured statusBarStyle alongside colors
    const { colors, statusBarStyle } = useTheme();
    const styles = createStyles(colors);

    if (scrollable) {
        return (
            <SafeAreaView style={[styles.container, style]}>
                {/* FIXED: Keeps the device time/battery readable when theme switches */}
                <StatusBar barStyle={statusBarStyle} backgroundColor={colors.background} />
                <ScrollView
                    contentContainerStyle={[styles.scrollContent, contentStyle]}
                    showsVerticalScrollIndicator={false}
                >
                    {children}
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.container, style]}>
            <StatusBar barStyle={statusBarStyle} backgroundColor={colors.background} />
            <View style={[styles.content, contentStyle]}>{children}</View>
        </SafeAreaView>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },
        content: {
            flex: 1,
        },
        scrollContent: {
            flexGrow: 1,
            backgroundColor: colors.background,
        },
    });
}

export default Screen;