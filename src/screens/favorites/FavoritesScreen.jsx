import React from 'react';
import { FlatList, Image, StyleSheet, View } from 'react-native';
import EmptyState from '../../components/common/EmptyState';
import Loader from '../../components/primitives/Loader';
import Screen from '../../components/primitives/Screen';
import Button from '../../components/primitives/Button';
import Text from '../../components/primitives/Text'; // Using your primitive text
import { useFavorites } from '../../hooks/useFavorites';
import { useTheme } from '../../context/ThemeContext'; // Dynamic theme connection

function FavoritesScreen() {
    const { favorites, isLoading, clearFavorites, removeFavorite } = useFavorites();
    const { colors } = useTheme();
    const styles = createStyles(colors);

    // Header layout for the list
    function renderHeader() {
        return (
            <View style={styles.headerCard}>
                <Text variant="label" style={styles.kicker}>Favorites</Text>
                <Text variant="title" style={styles.title}>Saved listings</Text>
                <Text variant="body" style={styles.description}>
                    Items added from the details screen are stored locally and stay on the device.
                </Text>

                <View style={styles.buttonGroup}>
                    <Button 
                        label="Clear all favorites" 
                        onPress={clearFavorites} 
                        type="secondary" 
                    />
                </View>
            </View>
        );
    }

    // Individual favorite item row layout
    function renderItem({ item }) {
        return (
            <View style={styles.itemCard}>
                <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text variant="label" style={styles.itemMeta}>
                    {item.location} · {item.price}
                </Text>
                <Text variant="body" style={styles.itemDescription}>
                    {item.description}
                </Text>

                <View style={styles.itemActions}>
                    <Button 
                        label="Remove" 
                        onPress={() => removeFavorite(item.listingId)} 
                        type="secondary" 
                    />
                </View>
            </View>
        );
    }

    return (
        <Screen>
            {isLoading ? (
                <Loader label="Loading saved listings..." />
            ) : (
                <FlatList
                    data={favorites}
                    keyExtractor={item => item.listingId}
                    contentContainerStyle={styles.content}
                    ListHeaderComponent={renderHeader}
                    ListEmptyComponent={
                        <EmptyState 
                            title="No saved listings yet" 
                            description="Open a listing details screen and add it to favorites." 
                        />
                    }
                    renderItem={renderItem}
                />
            )}
        </Screen>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        content: {
            padding: 20,
            paddingBottom: 32,
        },
        headerCard: {
            borderRadius: 24,
            backgroundColor: colors.surface,
            padding: 24,
            borderWidth: 1,
            borderColor: colors.border,
        },
        buttonGroup: {
            marginTop: 20,
            gap: 12,
        },
        kicker: {
            color: colors.success,
            textTransform: 'uppercase',
            letterSpacing: 0.8,
        },
        title: {
            marginTop: 10,
            fontWeight: '800',
        },
        description: {
            marginTop: 12,
            color: colors.mutedText,
            fontSize: 15,
            lineHeight: 22,
        },
        itemCard: {
            marginTop: 16,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.cardBackground || colors.surface, // Uses fallback to surface if cardBackground isn't parsed
            padding: 16,
        },
        itemImage: {
            width: '100%',
            height: 160,
            borderRadius: 16,
            marginBottom: 14,
            backgroundColor: colors.border,
        },
        itemTitle: {
            fontSize: 18,
            fontWeight: '700',
        },
        itemDescription: {
            marginTop: 8,
            color: colors.mutedText,
            fontSize: 14,
            lineHeight: 20,
        },
        itemMeta: {
            marginTop: 6,
            color: colors.primary,
            fontSize: 13,
        },
        itemActions: {
            marginTop: 14,
            gap: 10,
        },
    });
}

export default FavoritesScreen;