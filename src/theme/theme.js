export const themeNames = {
	light: 'light',
	dark: 'dark',
};

export const lightTheme = {
	name: themeNames.light,
	isDarkMode: false,
	statusBarStyle: 'dark-content',
	colors: {
		background: '#f6f7fb',
		surface: '#ffffff',
		text: '#111827',
		mutedText: '#6b7280',
		border: '#e5e7eb',
		primary: '#4f46e5',
		primaryDark: '#3730a3',
		success: '#16a34a',
		danger: '#dc2626',
		tabActiveBackground: '#eef2ff',
		cardBackground: '#fafafa',
	},
};

export const darkTheme = {
	name: themeNames.dark,
	isDarkMode: true,
	statusBarStyle: 'light-content',
	colors: {
		background: '#0f172a',
		surface: '#111827',
		text: '#f9fafb',
		mutedText: '#9ca3af',
		border: '#374151',
		primary: '#8b5cf6',
		primaryDark: '#c4b5fd',
		success: '#22c55e',
		danger: '#f87171',
		tabActiveBackground: '#1f2937',
		cardBackground: '#1f2937',
	},
};

export function getThemeByName(themeName) {
	return themeName === themeNames.dark ? darkTheme : lightTheme;
}
