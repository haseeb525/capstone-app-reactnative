import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { themeStorageKey } from '../constants/config';
import { getThemeByName, themeNames } from '../theme/theme';

const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
	const [themeName, setThemeName] = useState(themeNames.light);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		let isMounted = true;

		async function loadTheme() {
			try {
				const storedTheme = await AsyncStorage.getItem(themeStorageKey);
				if (isMounted && storedTheme) {
					setThemeName(storedTheme);
				}
			} catch (error) {
				console.error('Failed to load theme from storage:', error);
			} finally {
				if (isMounted) {
					setIsLoading(false);
				}
			}
		}

		loadTheme();

		return () => {
			isMounted = false;
		};
	}, []);

	// Wrapped in useCallback to stabilize reference
	const updateThemeName = useCallback(async (nextThemeName) => {
		setThemeName(nextThemeName);
		try {
			await AsyncStorage.setItem(themeStorageKey, nextThemeName);
		} catch (error) {
			console.error('Failed to save theme to storage:', error);
		}
	}, []);

	// Wrapped in useCallback and depends on themeName and updateThemeName
	const toggleTheme = useCallback(async () => {
		const nextThemeName = themeName === themeNames.dark ? themeNames.light : themeNames.dark;
		await updateThemeName(nextThemeName);
	}, [themeName, updateThemeName]);

	const theme = useMemo(() => getThemeByName(themeName), [themeName]);

	// All dependencies cleanly mapped out now
	const value = useMemo(
		() => ({
			themeName,
			isDarkMode: theme.isDarkMode,
			colors: theme.colors,
			statusBarStyle: theme.statusBarStyle,
			isLoading,
			setThemeName: updateThemeName,
			toggleTheme,
		}),
		[isLoading, theme, themeName, updateThemeName, toggleTheme],
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function useTheme() {
	const context = useContext(ThemeContext);

	if (!context) {
		throw new Error('useTheme must be used inside ThemeProvider');
	}

	return context;
}

export { ThemeProvider, useTheme };