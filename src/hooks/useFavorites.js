import { useEffect, useMemo, useState } from 'react';
import { readJson, writeJson } from '../services/storage/storageService';

const favoritesStorageKey = '@capstone/local-favorites';
const favoritesSubscribers = new Set();

function notifyFavoritesSubscribers(nextFavorites) {
	favoritesSubscribers.forEach(subscriber => subscriber(nextFavorites));
}

function useFavorites() {
	const [favorites, setFavorites] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		let isMounted = true;

		function handleFavoritesUpdate(nextFavorites) {
			if (isMounted) {
				setFavorites(nextFavorites);
			}
		}

		favoritesSubscribers.add(handleFavoritesUpdate);

		async function loadFavorites() {
			try {
				const storedFavorites = await readJson(favoritesStorageKey, []);
				if (isMounted) {
					setFavorites(Array.isArray(storedFavorites) ? storedFavorites : []);
				}
			} catch (loadError) {
				if (isMounted) {
					setError(loadError.message || 'Failed to load saved items');
				}
			} finally {
				if (isMounted) {
					setIsLoading(false);
				}
			}
		}

		loadFavorites();

		return () => {
			isMounted = false;
			favoritesSubscribers.delete(handleFavoritesUpdate);
		};
	}, []);

	async function saveFavorites(nextFavorites) {
		setFavorites(nextFavorites);
		await writeJson(favoritesStorageKey, nextFavorites);
		notifyFavoritesSubscribers(nextFavorites);
	}

	function isFavorite(listingId) {
		return favorites.some(favorite => favorite.listingId === listingId);
	}

	async function addFavorite(listing) {
		if (!listing || isFavorite(listing.id)) {
			return;
		}

		const nextFavorite = {
			listingId: listing.id,
			title: listing.title,
			price: listing.price,
			location: listing.location,
			description: listing.description,
			imageUrl: listing.imageUrl,
			createdAt: new Date().toISOString(),
		};

		await saveFavorites([nextFavorite, ...favorites]);
	}

	async function removeFavorite(listingId) {
		const nextFavorites = favorites.filter(favorite => favorite.listingId !== listingId);
		await saveFavorites(nextFavorites);
	}

	async function toggleFavorite(listing) {
		if (isFavorite(listing.id)) {
			await removeFavorite(listing.id);
			return false;
		}

		await addFavorite(listing);
		return true;
	}

	async function clearFavorites() {
		await saveFavorites([]);
	}

	const value = useMemo(
		() => ({
			favorites,
			isLoading,
			error,
			setError,
			addFavorite,
			removeFavorite,
			toggleFavorite,
			isFavorite,
			clearFavorites,
		}),
		[favorites, isLoading, error],
	);

	return value;
}

export { useFavorites };
