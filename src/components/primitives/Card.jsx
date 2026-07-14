import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

function Card({ children, style }) {
	const { colors } = useTheme();
	const styles = createStyles(colors);

	return <View style={[styles.card, style]}>{children}</View>;
}

function createStyles(colors) {
	return StyleSheet.create({
		card: {
			borderRadius: 20,
			backgroundColor: colors.surface,
			padding: 16,
			borderWidth: 1,
			borderColor: colors.border,
		},
	});
}

export default Card;
