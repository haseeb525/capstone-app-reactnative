import React from 'react';
import { StyleSheet, View } from 'react-native';
import Button from '../../components/primitives/Button';
import Screen from '../../components/primitives/Screen';
import Text from '../../components/primitives/Text'; // FIXED: Using your custom primitive Text component
import { useTheme } from '../../context/ThemeContext';

function SettingsScreen() {
    const { colors, themeName, toggleTheme } = useTheme();
    const styles = createStyles(colors);

    // Clean formatting helper for the UI text display
    const formattedThemeName = themeName.charAt(0).toUpperCase() + themeName.slice(1);

    return (
        <Screen contentStyle={styles.content} scrollable>
            <View style={styles.card}>
                <Text variant="label" style={styles.kicker}>Theme settings</Text>
                <Text variant="title" style={styles.title}>Appearance</Text>
                <Text variant="body" style={styles.description}>
                    Switch between light and dark mode. The selected theme updates the
                    whole app and stays saved on this device.
                </Text>

                <Text variant="label" style={styles.themeValue}>
                    Current theme: {formattedThemeName}
                </Text>

                <View style={styles.buttonGroup}>
                    <Button label="Toggle theme" onPress={toggleTheme} />
                </View>
            </View>
        </Screen>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        content: {
            padding: 20,
            justifyContent: 'center',
        },
        card: {
            borderRadius: 24,
            backgroundColor: colors.surface,
            padding: 24,
            borderWidth: 1,
            borderColor: colors.border,
        },
        kicker: {
            color: colors.primary,
            textTransform: 'uppercase',
            letterSpacing: 0.8,
        },
        title: {
            marginTop: 10,
            fontSize: 30,
            fontWeight: '800',
        },
        description: {
            marginTop: 12,
            color: colors.mutedText,
            fontSize: 15,
            lineHeight: 22,
        },
        themeValue: {
            marginTop: 16,
            color: colors.primaryDark,
            fontSize: 15,
        },
        buttonGroup: {
            marginTop: 20,
        },
    });
}

export default SettingsScreen;