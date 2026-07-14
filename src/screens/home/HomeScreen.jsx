import React, { useEffect, useState } from 'react';
import { FlatList, Image, RefreshControl, StyleSheet, View } from 'react-native';
import Button from '../../components/primitives/Button';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import Loader from '../../components/primitives/Loader';
import Screen from '../../components/primitives/Screen';
import Text from '../../components/primitives/Text'; // FIXED: Swapped native Text for your primitive
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getBrokenListings, getEmptyListings, getListings } from '../../services/api/listingService';

function HomeScreen({ navigation }) {
    const { user, signOut } = useAuth();
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [listings, setListings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState('');

    async function loadListings(loader = getListings) {
        try {
            setError('');
            const nextListings = await loader();
            setListings(nextListings);
        } catch (loadError) {
            setError(loadError.message || 'Failed to load listings');
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    }

    useEffect(() => {
        loadListings();
    }, []);

    function handleRefresh() {
        setIsRefreshing(true);
        loadListings();
    }

    function handleShowEmpty() {
        setIsLoading(true);
        loadListings(getEmptyListings);
    }

    function handleShowError() {
        setIsLoading(true);
        loadListings(getBrokenListings);
    }

    function renderHeader() {
        return (
            <View style={styles.card}>
                <Text variant="label" style={styles.kicker}>API listing</Text>
                <Text variant="title" style={styles.title}>Hello, {user?.name ?? 'Learner'}</Text>
                <Text variant="body" style={styles.description}>
                    This screen fetches mock listing data and shows loading, empty, error,
                    and refresh states.
                </Text>

                <View style={styles.buttonGroup}>
                    <Button label="Show empty state" onPress={handleShowEmpty} type="secondary" />
                    <Button label="Show error state" onPress={handleShowError} type="secondary" />
                    <Button label="Sign out" onPress={signOut} type="secondary" />
                </View>

                {isLoading ? (
                    <Loader label="Loading listings..." />
                ) : error ? (
                    <ErrorState
                        description={error}
                        onAction={() => {
                            setIsLoading(true);
                            loadListings();
                        }}
                    />
                ) : listings.length === 0 ? (
                    <EmptyState
                        description="No listings were returned from the mock API."
                        actionLabel="Reload"
                        onAction={() => {
                            setIsLoading(true);
                            loadListings();
                        }}
                    />
                ) : null}
            </View>
        );
    }

    return (
        <Screen>
            <FlatList
                data={listings}
                keyExtractor={item => item.id}
                refreshControl={
                    <RefreshControl 
                        refreshing={isRefreshing} 
                        onRefresh={handleRefresh} 
                        tintColor={colors.primary} // Matches dynamic loader color
                    />
                }
                contentContainerStyle={styles.content}
                ListHeaderComponent={renderHeader}
                renderItem={({ item }) => (
                    <View style={styles.listingCard}>
                        <Image source={{ uri: item.imageUrl }} style={styles.listingImage} />
                        <Text style={styles.listingTitle}>{item.title}</Text>
                        <Text variant="label" style={styles.listingMeta}>{item.location} · {item.price}</Text>
                        <Text variant="body" style={styles.listingDescription}>{item.description}</Text>
                        <View style={styles.itemAction}>
                            <Button 
                                label="View details" 
                                onPress={() => navigation.navigate('DetailsScreen', { listingId: item.id })} 
                                type="secondary" 
                            />
                        </View>
                    </View>
                )}
            />
        </Screen>
    );
}

function createStyles(colors) {
    return StyleSheet.create({
        content: {
            padding: 20,
        },
        card: {
            marginBottom: 16,
            borderRadius: 24,
            backgroundColor: colors.surface,
            padding: 24,
            borderWidth: 1,
            borderColor: colors.border,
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
        buttonGroup: {
            marginTop: 20,
            gap: 12,
        },
        listingCard: {
            marginTop: 16,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.cardBackground || colors.surface,
            padding: 16,
        },
        listingImage: {
            width: '100%',
            height: 180,
            borderRadius: 16,
            marginBottom: 14,
            backgroundColor: colors.border,
        },
        listingTitle: {
            fontSize: 18,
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
        itemAction: {
            marginTop: 14,
        },
    });
} // FIXED: Closed cleanly, removed duplicate bracket block junk safely

export default HomeScreen;