import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Button from '../../components/primitives/Button';
import Screen from '../../components/primitives/Screen';
import TextInput from '../../components/primitives/TextInput';
import Text from '../../components/primitives/Text'; // FIXED: Swapped native Text for your primitive
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext'; // Dynamic theme connection

function LoginScreen() {
    const { signIn } = useAuth();
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSignIn() {
        setIsSubmitting(true);
        try {
            await signIn(email.trim(), password);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Screen contentStyle={styles.content} scrollable>
            <View style={styles.card}>
                <Text variant="label" style={styles.kicker}>Capstone Project</Text>
                <Text variant="title" style={styles.title}>Sign in</Text>
                <Text variant="body" style={styles.description}>
                    Use any email and any password. This screen is intentionally simple
                    for learning the auth flow.
                </Text>

                <View style={styles.form}>
                    <TextInput
                        label="Email"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        placeholder="any@email.com"
                        value={email}
                        onChangeText={setEmail}
                    />

                    <TextInput
                        label="Password"
                        placeholder="your password"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                </View>

                <View style={styles.buttonGroup}>
                    <Button
                        label={isSubmitting ? 'Signing in...' : 'Sign in'}
                        onPress={handleSignIn}
                        disabled={isSubmitting}
                    />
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
        form: {
            marginTop: 20,
            gap: 14,
        },
        buttonGroup: {
            marginTop: 20,
        },
    });
}

export default LoginScreen;