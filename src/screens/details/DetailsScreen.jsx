import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Button from '../../components/primitives/Button';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import Loader from '../../components/primitives/Loader';
import Screen from '../../components/primitives/Screen';
import Text from '../../components/primitives/Text'; // FIXED: Swapped native Text for your primitive
import { getListingById } from '../../services/api/listingService';
import { useFavorites } from '../../hooks/useFavorites';
import { useTheme } from '../../context/ThemeContext'; // FIXED: Added missing theme hook import

function DetailsScreen({ route }) {
    const listingId = route?.params?.listingId ?? '1';
    
    // FIXED: Added missing local state for holding the active listing item
    const [listing, setListing] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    
    const { colors } = useTheme();
    const { isFavorite, toggleFavorite } = useFavorites();
    const styles = createStyles(colors);

    // FIXED: Removed duplicate declaration block
    const favoriteStatus = listing ? isFavorite(listing.listingId) : false;

    useEffect(() => {
        async function loadListing() {
            try {
                setError('');
                const nextListing = await getListingById(listingId);
                setListing(nextListing);
            } catch (loadError) {
                setError(loadError.message || 'Failed to load listing');
            } finally {
                setIsLoading(false);
            }
        }

        loadListing();
    }, [listingId]);

    return (
        <Screen contentStyle={styles.content} scrollable>
            <View style={styles.card}>
                <Text variant="label" style={styles.kicker}>Details</Text>
                <Text variant="title" style={styles.title}>Listing details</Text>
                <Text variant="body" style={styles.description}>
                    This screen reads one item from the mock API and shows its details.
                </Text>

                {isLoading ? (
                    <Loader label="Loading details..." />
                ) : error ? (
                    <ErrorState description={error} />
                ) : listing ? (
                    <View style={styles.detailCard}>
                        <Image source={{ uri: listing.imageUrl }} style={styles.detailImage} />
                        <Text style={styles.listingTitle}>{listing.title}</Text>
                        <Text variant="label" style={styles.listingMeta}>
                            {listing.location} · {listing.price}
                        </Text>
                        <Text variant="body" style={styles.listingDescription}>
                            {listing.description}
                        </Text>
                        <View style={styles.buttonGroup}>
                            <Button
                                label={favoriteStatus ? 'Remove from favorites' : 'Add to favorites'}
                                onPress={() => toggleFavorite(listing)}
                                type="secondary"
                            />
                        </View>
                    </View>
                ) : (
                    <EmptyState description="No listing was found for this item." />
                )}
            </View>
        </Screen>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        content: {
            padding: 20,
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
            fontWeight: '800',
        },
        description: {
            marginTop: 12,
            color: colors.mutedText,
            fontSize: 15,
            lineHeight: 22,
        },
        detailCard: {
            marginTop: 18,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.cardBackground || colors.surface,
            padding: 16,
        },
        detailImage: {
            width: '100%',
            height: 220,
            borderRadius: 16,
            marginBottom: 14,
            backgroundColor: colors.border,
        },
        listingTitle: {
            fontSize: 20,
            fontWeight: '700',
        },
        listingMeta: {
            marginTop: 6,
            color: colors.primary,
        },
        listingDescription: {
            marginTop: 10,
            color: colors.mutedText,
            fontSize: 14,
            lineHeight: 20,
        },
        buttonGroup: {
            marginTop: 16,
        },
    });
}

export default DetailsScreen;