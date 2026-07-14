import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

function Button({ label, onPress, type = 'primary', disabled = false }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const isSecondary = type === 'secondary';

    return (
        <Pressable
            accessibilityRole="button"
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                isSecondary && styles.secondaryButton,
                disabled && styles.disabledButton,
                pressed && !disabled && styles.pressedButton,
            ]}
        >
            <View>
                <Text
                    style={[
                        styles.label,
                        isSecondary && styles.secondaryLabel,
                        disabled && styles.disabledLabel,
                    ]}
                >
                    {label}
                </Text>
            </View>
        </Pressable>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        button: {
            minHeight: 48,
            borderRadius: 14,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.primary,
            paddingHorizontal: 16,
        },
        secondaryButton: {
            backgroundColor: 'transparent',
            borderWidth: 1,
            borderColor: colors.border,
        },
        pressedButton: {
            opacity: 0.85,
        },
        disabledButton: {
            // FIXED: Using dynamic border color so the text remains visible across themes
            backgroundColor: colors.border, 
        },
        label: {
            color: colors.surface,
            fontSize: 16,
            fontWeight: '600',
        },
        secondaryLabel: {
            color: colors.text,
        },
        disabledLabel: {
            color: colors.mutedText,
        },
    });
}

export default Button;