import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

function Loader({ label = 'Loading...' }) {
	const { colors } = useTheme();
	const styles = createStyles(colors);
	return (
		<View style={styles.container}>
			<ActivityIndicator size="large" color={colors.primary} />
			<Text style={styles.label}>{label}</Text>
		</View>
	);
}

function createStyles(colors) {
	return StyleSheet.create({
		container: {
			alignItems: 'center',
			justifyContent: 'center',
			paddingVertical: 24,
			gap: 12,
		},
		label: {
			color: colors.mutedText,
			fontSize: 14,
		},
	});
}

export default Loader;
