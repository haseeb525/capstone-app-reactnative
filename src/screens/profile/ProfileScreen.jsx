import React, { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker'; // Image Picker tool
import Button from '../../components/primitives/Button';
import TextInput from '../../components/primitives/TextInput';
import Screen from '../../components/primitives/Screen';
import Text from '../../components/primitives/Text'; // Custom primitive text
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

function ProfileScreen() {
    const { user, signOut, updateUserProfile, clearUserProfile } = useAuth();
    const { colors } = useTheme();
    const styles = createStyles(colors);

    // Form Field States
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [bio, setBio] = useState('');
    const [avatar, setAvatar] = useState(''); // Local avatar URI state
    const [message, setMessage] = useState('');

    // Sync state with local device storage profile records
    useEffect(() => {
        setName(user?.name ?? '');
        setEmail(user?.email ?? '');
        setPhone(user?.phone ?? '');
        setBio(user?.bio ?? '');
        setAvatar(user?.avatar ?? '');
    }, [user]);

    function resetForm() {
        setName(user?.name ?? '');
        setEmail(user?.email ?? '');
        setPhone(user?.phone ?? '');
        setBio(user?.bio ?? '');
        setAvatar(user?.avatar ?? '');
        setMessage('');
    }

    // Opens device image gallery cleanly
    function handlePickImage() {
        const options = {
            mediaType: 'photo',
            quality: 0.7,
        };

        launchImageLibrary(options, (response) => {
            if (response.didCancel) return;
            if (response.errorMessage) {
                setMessage('Error picking image.');
                return;
            }

            const selectedImageUri = response.assets?.[0]?.uri;
            if (selectedImageUri) {
                setAvatar(selectedImageUri);
            }
        });
    }

    async function handleSaveProfile() {
        await updateUserProfile({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            bio: bio.trim(),
            avatar: avatar, // Persists avatar URI alongside regular strings
        });
        setMessage('Profile saved locally.');
    }

    function handleClearProfile() {
        Alert.alert('Delete profile', 'Clear the saved profile fields from this device?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await clearUserProfile();
                    setAvatar('');
                    setMessage('Profile cleared.');
                },
            },
        ]);
    }

    return (
        <Screen scrollable>
            <View style={styles.card}>
                <Text variant="label" style={styles.kicker}>Profile management</Text>
                <Text variant="title" style={styles.title}>Edit profile</Text>
                <Text variant="body" style={styles.description}>
                    Update your local profile fields. The changes stay on the device and
                    also update the signed-in session.
                </Text>

                {/* Interactive Avatar Container */}
                <View style={styles.avatarSection}>
                    <TouchableOpacity onPress={handlePickImage} activeOpacity={0.8} style={styles.avatarFrame}>
                        {avatar ? (
                            <Image source={{ uri: avatar }} style={styles.avatarImage} />
                        ) : (
                            <View style={styles.avatarPlaceholder}>
                                <Text style={styles.avatarPlaceholderText}>＋</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                    <Text variant="body" style={styles.avatarLabel}>Tap to change avatar picture</Text>
                </View>

                <View style={styles.form}>
                    <TextInput label="Name" placeholder="Your name" value={name} onChangeText={setName} />
                    <TextInput label="Email" placeholder="you@example.com" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
                    <TextInput label="Phone" placeholder="03xx-xxxxxxx" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
                    <TextInput label="Bio" placeholder="Short bio" value={bio} onChangeText={setBio} multiline textAlignVertical="top" style={styles.bioWrap} inputStyle={styles.bioInput} />
                </View>

                {/* Display Record Preview */}
                <View style={styles.previewCard}>
                    <Text variant="label" style={styles.previewLabel}>Saved profile preview</Text>
                    <View style={styles.previewRow}>
                        {user?.avatar ? (
                            <Image source={{ uri: user.avatar }} style={styles.previewAvatar} />
                        ) : (
                            <View style={[styles.previewAvatar, { backgroundColor: colors.border, justifyContent: 'center', alignItems: 'center' }]}>
                                <Text style={{ fontSize: 12, color: colors.mutedText }}>No Pic</Text>
                            </View>
                        )}
                        <View style={styles.previewInfo}>
                            <Text variant="body" style={styles.previewValue}>Name: {user?.name || 'Not saved yet'}</Text>
                            <Text variant="body" style={styles.previewValue}>Email: {user?.email || 'Not saved yet'}</Text>
                            <Text variant="body" style={styles.previewValue}>Phone: {user?.phone || 'Not saved yet'}</Text>
                        </View>
                    </View>
                    <Text variant="body" style={styles.previewBio}>Bio: {user?.bio || 'Not saved yet'}</Text>
                </View>

                {message ? <Text variant="body" style={styles.message}>{message}</Text> : null}

                <View style={styles.buttonGroup}>
                    <Button label="Save profile" onPress={handleSaveProfile} />
                    <Button label="Reset form" onPress={resetForm} type="secondary" />
                    <Button label="Delete profile data" onPress={handleClearProfile} type="secondary" />
                    <Button label="Sign out" onPress={signOut} type="secondary" />
                </View>
            </View>
        </Screen>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        card: {
            borderRadius: 24,
            backgroundColor: colors.surface,
            padding: 24,
            borderWidth: 1,
            borderColor: colors.border,
        },
        kicker: {
            color: colors.primaryDark,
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
        avatarSection: {
            alignItems: 'center',
            marginTop: 20,
            marginBottom: 10,
        },
        avatarFrame: {
            width: 100,
            height: 100,
            borderRadius: 50,
            overflow: 'hidden',
            borderWidth: 2,
            borderColor: colors.primary,
            backgroundColor: colors.border,
        },
        avatarImage: {
            width: '100%',
            height: '100%',
        },
        avatarPlaceholder: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        avatarPlaceholderText: {
            fontSize: 32,
            color: colors.primary,
            fontWeight: '300',
        },
        avatarLabel: {
            marginTop: 8,
            fontSize: 13,
            color: colors.mutedText,
        },
        form: {
            marginTop: 10,
            gap: 14,
        },
        bioWrap: {
            minHeight: 110,
        },
        bioInput: {
            minHeight: 110,
            textAlignVertical: 'top',
        },
        previewCard: {
            marginTop: 20,
            borderRadius: 20,
            padding: 16,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.cardBackground || colors.surface,
        },
        previewLabel: {
            color: colors.primary,
            textTransform: 'uppercase',
            letterSpacing: 0.8,
            marginBottom: 12,
        },
        previewRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            marginBottom: 10,
        },
        previewAvatar: {
            width: 60,
            height: 60,
            borderRadius: 30,
            borderWidth: 1,
            borderColor: colors.border,
        },
        previewInfo: {
            flex: 1,
            gap: 2,
        },
        previewValue: {
            fontSize: 14,
        },
        previewBio: {
            color: colors.mutedText,
            fontSize: 14,
            lineHeight: 20,
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: colors.border,
            paddingTop: 8,
        },
        message: {
            marginTop: 12,
            color: colors.success,
            fontWeight: '600',
        },
        buttonGroup: {
            marginTop: 20,
            gap: 10,
        },
    });
}

export default ProfileScreen;